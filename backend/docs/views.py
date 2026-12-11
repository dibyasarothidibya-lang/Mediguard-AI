from typing import Any

from accounts.authentication import FirebaseAuthentication
from accounts.models import UserProfile
from django.conf import settings
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import connection
from django.urls import URLPattern, URLResolver, get_resolver
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from medicines.models import (
    CatalogDataset,
    CatalogImportBatch,
    CatalogProduct,
    ChatInteraction,
    EvidenceRecord,
    TrustedSource,
)
from rest_framework import status
from rest_framework.exceptions import APIException, AuthenticationFailed
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    DocsSettings,
    PitchSection,
    TeamMember,
    process_avatar_bytes,
    process_avatar_data_uri,
)


def is_admin_user(user, claims=None) -> bool:
    if not user or not user.is_authenticated:
        return False
    profile = getattr(user, "profile", None)
    token_uid = (claims.get("uid") or "").strip() if isinstance(claims, dict) else ""
    profile_uid = (profile.firebase_uid or "").strip() if profile else ""
    admin_uids = getattr(settings, "ADMIN_FIREBASE_UIDS", [])
    return bool(
        user.is_superuser
        or user.is_staff
        or (bool(token_uid) and token_uid in admin_uids)
        or (bool(profile_uid) and profile_uid in admin_uids)
    )


def try_get_admin_actor(request) -> tuple[Any, bool]:
    """Attempt Firebase auth if Bearer token is provided; never fail public requests."""
    if getattr(request, "user", None) and request.user.is_authenticated:
        return request.user, is_admin_user(request.user, getattr(request, "auth", None))

    auth_header = request.META.get("HTTP_AUTHORIZATION", "")
    if not auth_header.startswith("Bearer "):
        return None, False

    try:
        res = FirebaseAuthentication().authenticate(request)
        if res is None:
            return None, False
        user, claims = res
        return user, is_admin_user(user, claims)
    except (AuthenticationFailed, APIException):
        return None, False


def _serialize_settings(settings_obj: DocsSettings, is_admin_preview: bool = False) -> dict[str, Any]:
    now = timezone.now()
    vis_status, is_public = settings_obj.evaluate_visibility(now=now)
    return {
        "is_enabled": settings_obj.is_enabled,
        "visible_from": settings_obj.visible_from.isoformat() if settings_obj.visible_from else None,
        "visible_until": settings_obj.visible_until.isoformat() if settings_obj.visible_until else None,
        "status": vis_status,
        "is_publicly_visible": is_public,
        "is_admin_preview": is_admin_preview,
        "updated_at": settings_obj.updated_at.isoformat() if settings_obj.updated_at else None,
        "updated_by": settings_obj.updated_by,
        "server_time": now.isoformat(),
    }


def _serialize_pitch_section(section: PitchSection) -> dict[str, Any]:
    return {
        "id": section.id,
        "order": section.order,
        "title": section.title,
        "slug": section.slug,
        "body": section.body,
        "callout": section.callout,
        "is_active": section.is_active,
        "updated_at": section.updated_at.isoformat() if section.updated_at else None,
    }


def _serialize_team_member(member: TeamMember) -> dict[str, Any]:
    return {
        "id": member.id,
        "name": member.name,
        "role": member.role,
        "email": member.email,
        "avatar_data": member.avatar_data,
        "display_order": member.display_order,
        "updated_at": member.updated_at.isoformat() if member.updated_at else None,
    }


def _introspect_api_endpoints() -> list[dict[str, Any]]:
    """Introspect live Django URL patterns under /api/."""
    endpoints: list[dict[str, Any]] = []

    def walk(patterns, prefix=""):
        for entry in patterns:
            if isinstance(entry, URLResolver):
                walk(entry.url_patterns, prefix + str(entry.pattern))
            elif isinstance(entry, URLPattern):
                full_path = "/" + (prefix + str(entry.pattern)).lstrip("/")
                if not full_path.startswith("/api/"):
                    continue
                view_cls = getattr(entry.callback, "view_class", None)
                methods = []
                auth_required = False
                if view_cls is not None:
                    for m in ("get", "post", "put", "patch", "delete"):
                        if hasattr(view_cls, m):
                            methods.append(m.upper())
                    perms = getattr(view_cls, "permission_classes", [])
                    auth_required = bool(perms)
                doc = (view_cls.__doc__ or entry.callback.__doc__ or "").strip().splitlines()[0] if (view_cls or entry.callback) and (getattr(view_cls, "__doc__", None) or getattr(entry.callback, "__doc__", None)) else ""
                endpoints.append({
                    "path": full_path,
                    "name": entry.name or "",
                    "methods": methods or ["GET"],
                    "auth_required": auth_required,
                    "summary": doc,
                })

    walk(get_resolver().url_patterns)
    return endpoints


def _build_live_telemetry() -> dict[str, Any]:
    now = timezone.now()
    db_ok = True
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    except Exception:
        db_ok = False

    db_counts = {
        "registered_users": UserProfile.objects.count(),
        "active_users": UserProfile.objects.filter(query_count__gt=0).count(),
        "total_queries": ChatInteraction.objects.count(),
        "catalog_products": CatalogProduct.objects.count(),
        "catalog_datasets": CatalogDataset.objects.count(),
        "catalog_import_batches": CatalogImportBatch.objects.count(),
        "trusted_sources": TrustedSource.objects.count(),
        "evidence_records": EvidenceRecord.objects.count(),
    }

    active_features = [
        {
            "name": "Medicine & Packaging Q&A",
            "status": "active" if bool(getattr(settings, "GEMINI_API_KEY", "")) else "not_configured",
            "detail": f"Gemini pipeline ({getattr(settings, 'GEMINI_MODEL', 'configured')}) with scope guardrails and 3-day user history",
        },
        {
            "name": "DGDA-Aligned Local Catalogue Lookup",
            "status": "active" if db_counts["catalog_products"] > 0 else "empty",
            "detail": f"{db_counts['catalog_products']:,} normalized CatalogProduct records across {db_counts['catalog_datasets']} dataset(s)",
        },
        {
            "name": "openFDA Live Dataset Retrieval",
            "status": "active" if bool(getattr(settings, "OPENFDA_API_KEY", "")) else "public_tier",
            "detail": "Live FDA drug label retrieval via medicines.services.openfda_service",
        },
        {
            "name": "GS1 DataMatrix & QR Scanner",
            "status": "active",
            "detail": "Client-side barcode/QR decoding via html5-qrcode integrated into /chat composer",
        },
        {
            "name": "Medicine Image / Label Analysis",
            "status": "active",
            "detail": "Multipart/base64 image upload (<=5 MB) processed via Gemini multimodal pipeline",
        },
        {
            "name": "Firebase Auth & Role-Gated Admin Audit",
            "status": "active",
            "detail": "Firebase JWT verification via firebase_admin + ADMIN_FIREBASE_UIDS allowlist",
        },
    ]

    return {
        "recorded_at": now.isoformat(),
        "database_counts": db_counts,
        "active_features": active_features,
        "api_endpoints": _introspect_api_endpoints(),
        "service_health": {
            "database": "healthy" if db_ok else "degraded",
            "gemini_configured": bool(getattr(settings, "GEMINI_API_KEY", "")),
            "gemini_model": getattr(settings, "GEMINI_MODEL", ""),
            "openfda_configured": bool(getattr(settings, "OPENFDA_API_KEY", "")),
            "firebase_auth_configured": True,
        },
    }


def _check_public_gate(request) -> tuple[DocsSettings, bool, Response | None]:
    settings_obj = DocsSettings.get_solo()
    _, is_admin = try_get_admin_actor(request)
    vis_status, is_public = settings_obj.evaluate_visibility()
    if not is_public and not is_admin:
        return (
            settings_obj,
            False,
            Response(
                {
                    "detail": "Documentation is currently unavailable.",
                    "access": _serialize_settings(settings_obj, is_admin_preview=False),
                },
                status=status.HTTP_403_FORBIDDEN,
            ),
        )
    return settings_obj, is_admin and not is_public, None


class DocsOverviewView(APIView):
    """Public /docs payload combining pitch deck, team, and live telemetry (gated by DocsSettings)."""

    authentication_classes = []
    permission_classes = []

    def get(self, request):
        settings_obj, is_admin_preview, blocked_resp = _check_public_gate(request)
        if blocked_resp is not None:
            return blocked_resp

        sections = PitchSection.objects.filter(is_active=True).order_by("order", "id")
        members = TeamMember.objects.all().order_by("display_order", "id")

        return Response({
            "access": _serialize_settings(settings_obj, is_admin_preview=is_admin_preview),
            "pitch_sections": [_serialize_pitch_section(s) for s in sections],
            "team": [_serialize_team_member(m) for m in members],
            "system_telemetry": _build_live_telemetry(),
        })


class DocsTelemetryView(APIView):
    """Live system telemetry endpoint for /docs real-time refresh (gated by DocsSettings)."""

    authentication_classes = []
    permission_classes = []

    def get(self, request):
        settings_obj, is_admin_preview, blocked_resp = _check_public_gate(request)
        if blocked_resp is not None:
            return blocked_resp

        return Response({
            "access": _serialize_settings(settings_obj, is_admin_preview=is_admin_preview),
            "system_telemetry": _build_live_telemetry(),
        })


class BaseAdminDocsView(APIView):
    authentication_classes = [FirebaseAuthentication]
    permission_classes = [IsAuthenticated]

    def _require_admin(self, request) -> Response | None:
        if not is_admin_user(request.user, getattr(request, "auth", None)):
            return Response(
                {"detail": "Access denied. Administrator privileges required."},
                status=status.HTTP_403_FORBIDDEN,
            )
        return None


class DocsAdminDetailView(BaseAdminDocsView):
    """Admin view returning DocsSettings, all PitchSections, and all TeamMembers."""

    def get(self, request):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        settings_obj = DocsSettings.get_solo()
        sections = PitchSection.objects.all().order_by("order", "id")
        members = TeamMember.objects.all().order_by("display_order", "id")

        return Response({
            "settings": _serialize_settings(settings_obj, is_admin_preview=True),
            "pitch_sections": [_serialize_pitch_section(s) for s in sections],
            "team": [_serialize_team_member(m) for m in members],
        })


class DocsAdminSettingsView(BaseAdminDocsView):
    """Admin endpoint to toggle /docs visibility and schedule window."""

    parser_classes = [JSONParser]

    def patch(self, request):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        settings_obj = DocsSettings.get_solo()
        data = request.data if isinstance(request.data, dict) else {}

        if "is_enabled" in data:
            settings_obj.is_enabled = bool(data["is_enabled"])

        for field in ("visible_from", "visible_until"):
            if field in data:
                raw_val = data[field]
                if raw_val in (None, ""):
                    setattr(settings_obj, field, None)
                elif isinstance(raw_val, str):
                    parsed = parse_datetime(raw_val)
                    if parsed is None:
                        return Response(
                            {"detail": f"Invalid ISO datetime for {field}."},
                            status=status.HTTP_400_BAD_REQUEST,
                        )
                    if timezone.is_naive(parsed):
                        parsed = timezone.make_aware(parsed, timezone.utc)
                    setattr(settings_obj, field, parsed)
                else:
                    return Response(
                        {"detail": f"Invalid value for {field}."},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

        profile = getattr(request.user, "profile", None)
        settings_obj.updated_by = (
            (profile.email if profile and profile.email else request.user.email)
            or request.user.username
        )

        try:
            settings_obj.full_clean()
        except DjangoValidationError as exc:
            return Response({"detail": "; ".join(exc.messages)}, status=status.HTTP_400_BAD_REQUEST)

        settings_obj.save()
        return Response({"settings": _serialize_settings(settings_obj, is_admin_preview=True)})


class DocsAdminPitchSectionView(BaseAdminDocsView):
    """Admin endpoint to edit or reorder a PitchSection."""

    parser_classes = [JSONParser]

    def patch(self, request, pk: int):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        section = PitchSection.objects.filter(pk=pk).first()
        if section is None:
            return Response({"detail": "Pitch section not found."}, status=status.HTTP_404_NOT_FOUND)

        data = request.data if isinstance(request.data, dict) else {}
        if "title" in data:
            title = str(data["title"]).strip()
            if not title:
                return Response({"detail": "Title cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
            section.title = title[:255]
        if "body" in data:
            body = str(data["body"]).strip()
            if not body:
                return Response({"detail": "Body cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
            section.body = body
        if "callout" in data:
            section.callout = str(data["callout"]).strip()
        if "order" in data:
            try:
                order_val = int(data["order"])
                if order_val < 1:
                    raise ValueError
                section.order = order_val
            except (TypeError, ValueError):
                return Response({"detail": "Order must be a positive integer."}, status=status.HTTP_400_BAD_REQUEST)
        if "is_active" in data:
            section.is_active = bool(data["is_active"])

        section.save()
        return Response({"section": _serialize_pitch_section(section)})


def _extract_avatar_from_request(request) -> tuple[bool, str]:
    """Return (has_avatar_update, processed_data_uri)."""
    if "avatar" in request.FILES:
        uploaded = request.FILES["avatar"]
        raw = uploaded.read()
        return True, process_avatar_bytes(raw)

    data = request.data
    if data.get("clear_avatar") in (True, "true", "True", "1"):
        return True, ""

    avatar_data = data.get("avatar_data")
    if isinstance(avatar_data, str) and avatar_data.strip():
        return True, process_avatar_data_uri(avatar_data.strip())

    return False, ""


class DocsAdminTeamListCreateView(BaseAdminDocsView):
    """Admin endpoint to create a TeamMember with server-side image validation & resizing."""

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        name = str(request.data.get("name", "")).strip()
        role = str(request.data.get("role", "")).strip()
        email = str(request.data.get("email", "")).strip()

        if not name or not role:
            return Response(
                {"detail": "Name and role are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            display_order = int(request.data.get("display_order") or (TeamMember.objects.count() + 1))
            if display_order < 1:
                display_order = 1
        except (TypeError, ValueError):
            display_order = TeamMember.objects.count() + 1

        try:
            has_avatar, avatar_uri = _extract_avatar_from_request(request)
        except DjangoValidationError as exc:
            return Response({"detail": "; ".join(exc.messages)}, status=status.HTTP_400_BAD_REQUEST)

        member = TeamMember.objects.create(
            name=name[:150],
            role=role[:150],
            email=email[:254],
            avatar_data=avatar_uri if has_avatar else "",
            display_order=display_order,
        )
        return Response({"member": _serialize_team_member(member)}, status=status.HTTP_201_CREATED)


class DocsAdminTeamDetailView(BaseAdminDocsView):
    """Admin endpoint to update or delete a TeamMember."""

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def patch(self, request, pk: int):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        member = TeamMember.objects.filter(pk=pk).first()
        if member is None:
            return Response({"detail": "Team member not found."}, status=status.HTTP_404_NOT_FOUND)

        if "name" in request.data:
            name = str(request.data["name"]).strip()
            if not name:
                return Response({"detail": "Name cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
            member.name = name[:150]
        if "role" in request.data:
            role = str(request.data["role"]).strip()
            if not role:
                return Response({"detail": "Role cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)
            member.role = role[:150]
        if "email" in request.data:
            member.email = str(request.data["email"]).strip()[:254]
        if "display_order" in request.data:
            try:
                order_val = int(request.data["display_order"])
                if order_val < 1:
                    raise ValueError
                member.display_order = order_val
            except (TypeError, ValueError):
                return Response(
                    {"detail": "Display order must be a positive integer."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        try:
            has_avatar, avatar_uri = _extract_avatar_from_request(request)
        except DjangoValidationError as exc:
            return Response({"detail": "; ".join(exc.messages)}, status=status.HTTP_400_BAD_REQUEST)

        if has_avatar:
            member.avatar_data = avatar_uri

        member.save()
        return Response({"member": _serialize_team_member(member)})

    def delete(self, request, pk: int):
        denied = self._require_admin(request)
        if denied is not None:
            return denied

        member = TeamMember.objects.filter(pk=pk).first()
        if member is None:
            return Response({"detail": "Team member not found."}, status=status.HTTP_404_NOT_FOUND)

        member.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
