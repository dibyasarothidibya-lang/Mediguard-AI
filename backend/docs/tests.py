import base64
import io
from datetime import timedelta
from unittest.mock import patch

from accounts.models import UserProfile
from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from django.utils import timezone
from PIL import Image
from rest_framework.test import APIClient

from .models import DocsSettings, PitchSection, TeamMember
from .seed_data import seed_docs_defaults


def _make_test_png_bytes(width=800, height=500, color=(20, 140, 130)) -> bytes:
    buf = io.BytesIO()
    img = Image.new("RGB", (width, height), color)
    img.save(buf, format="PNG")
    return buf.getvalue()


@override_settings(ADMIN_FIREBASE_UIDS=["uid-admin-1"])
class DocsModuleTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        seed_docs_defaults()

        User = get_user_model()
        self.admin_user = User.objects.create_user(username="admin_u", email="admin@example.com")
        UserProfile.objects.create(
            user=self.admin_user,
            firebase_uid="uid-admin-1",
            email="admin@example.com",
            display_name="Admin",
        )
        self.regular_user = User.objects.create_user(username="reg_u", email="user@example.com")
        UserProfile.objects.create(
            user=self.regular_user,
            firebase_uid="uid-user-1",
            email="user@example.com",
            display_name="Regular",
        )

    def test_seed_is_idempotent_and_preserves_edits(self):
        self.assertEqual(PitchSection.objects.count(), 10)
        sec = PitchSection.objects.get(slug="the-vision")
        sec.title = "Custom Edited Vision"
        sec.save()

        created, existing = seed_docs_defaults()
        self.assertEqual(created, 0)
        self.assertEqual(existing, 10)
        sec.refresh_from_db()
        self.assertEqual(sec.title, "Custom Edited Vision")

    def test_access_control_toggle_and_schedule_window(self):
        settings_obj = DocsSettings.get_solo()
        settings_obj.is_enabled = False
        settings_obj.save()

        # OFF -> blocked for public
        resp = self.client.get("/api/docs/overview/")
        self.assertEqual(resp.status_code, 403)
        self.assertEqual(resp.json()["access"]["status"], "hidden")

        # OFF -> admin preview still allowed
        with patch(
            "docs.views.FirebaseAuthentication.authenticate",
            return_value=(self.admin_user, {"uid": "uid-admin-1"}),
        ):
            resp = self.client.get(
                "/api/docs/overview/",
                HTTP_AUTHORIZATION="Bearer fake-admin-token",
            )
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.json()["access"]["is_admin_preview"])

        # ON without schedule -> public
        settings_obj.is_enabled = True
        settings_obj.visible_from = None
        settings_obj.visible_until = None
        settings_obj.save()
        resp = self.client.get("/api/docs/overview/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(len(resp.json()["pitch_sections"]), 10)

        # Scheduled in future -> blocked
        now = timezone.now()
        settings_obj.visible_from = now + timedelta(hours=2)
        settings_obj.visible_until = now + timedelta(hours=5)
        settings_obj.save()
        resp = self.client.get("/api/docs/overview/")
        self.assertEqual(resp.status_code, 403)
        self.assertEqual(resp.json()["access"]["status"], "scheduled")

        # Inside active window -> public
        settings_obj.visible_from = now - timedelta(hours=1)
        settings_obj.visible_until = now + timedelta(hours=2)
        settings_obj.save()
        resp = self.client.get("/api/docs/overview/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["access"]["status"], "public")

        # Expired -> blocked
        settings_obj.visible_from = now - timedelta(hours=5)
        settings_obj.visible_until = now - timedelta(hours=1)
        settings_obj.save()
        resp = self.client.get("/api/docs/overview/")
        self.assertEqual(resp.status_code, 403)
        self.assertEqual(resp.json()["access"]["status"], "expired")

    def test_admin_pitch_edit_and_team_crud_with_image_resize(self):
        # Non-admin rejected
        self.client.force_authenticate(user=self.regular_user, token={"uid": "uid-user-1"})
        resp = self.client.patch("/api/docs/admin/settings/", {"is_enabled": False}, format="json")
        self.assertEqual(resp.status_code, 403)

        # Admin authenticated
        self.client.force_authenticate(user=self.admin_user, token={"uid": "uid-admin-1"})
        sec = PitchSection.objects.first()
        resp = self.client.patch(
            f"/api/docs/admin/pitch/{sec.id}/",
            {"title": "Updated Pitch Title"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["section"]["title"], "Updated Pitch Title")

        # Create team member with 800x500 PNG -> auto-resized to 400x400
        raw_png = _make_test_png_bytes(800, 500)
        b64_uri = "data:image/png;base64," + base64.b64encode(raw_png).decode("ascii")
        resp = self.client.post(
            "/api/docs/admin/team/",
            {
                "name": "Dibya Sarothi",
                "role": "Founder & Architect",
                "email": "dibyasarothidibya@gmail.com",
                "avatar_data": b64_uri,
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        member_data = resp.json()["member"]
        self.assertTrue(member_data["avatar_data"].startswith("data:image/"))

        # Verify output dimensions are 400x400
        _, out_b64 = member_data["avatar_data"].split(";base64,", 1)
        with Image.open(io.BytesIO(base64.b64decode(out_b64))) as out_img:
            self.assertEqual(out_img.size, (400, 400))

        # Reject invalid image
        bad_resp = self.client.post(
            "/api/docs/admin/team/",
            {"name": "Bad", "role": "Test", "avatar_data": "data:image/png;base64,bm90YW5pbWFnZQ=="},
            format="json",
        )
        self.assertEqual(bad_resp.status_code, 400)

        # Delete team member
        del_resp = self.client.delete(f"/api/docs/admin/team/{member_data['id']}/")
        self.assertEqual(del_resp.status_code, 204)
        self.assertEqual(TeamMember.objects.count(), 0)

    def test_live_telemetry_reflects_real_db_counts(self):
        resp = self.client.get("/api/docs/telemetry/")
        self.assertEqual(resp.status_code, 200)
        telemetry = resp.json()["system_telemetry"]
        self.assertEqual(telemetry["database_counts"]["registered_users"], 2)
        self.assertEqual(telemetry["service_health"]["database"], "healthy")
        paths = [e["path"] for e in telemetry["api_endpoints"]]
        self.assertIn("/api/chat/", paths)
        self.assertIn("/api/docs/overview/", paths)
