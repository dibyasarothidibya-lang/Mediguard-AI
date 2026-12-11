import base64
import io
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from PIL import Image, ImageOps, UnidentifiedImageError


MAX_AVATAR_BYTES = 5 * 1024 * 1024  # 5 MB
AVATAR_SIZE = (400, 400)
ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}


def process_avatar_bytes(raw_bytes: bytes) -> str:
    """Validate image bytes and return a 400x400 WebP/JPEG data URI."""
    if not raw_bytes:
        return ""
    if len(raw_bytes) > MAX_AVATAR_BYTES:
        raise ValidationError("Avatar image must be 5 MB or smaller.")

    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            if img.format not in ALLOWED_IMAGE_FORMATS:
                raise ValidationError("Only JPEG, PNG, and WebP images are supported.")
            img = ImageOps.exif_transpose(img)
            if img.mode in ("RGBA", "LA", "P"):
                background = Image.new("RGB", img.size, (255, 255, 255))
                if img.mode == "P":
                    img = img.convert("RGBA")
                background.paste(img, mask=img.split()[-1] if "A" in img.getbands() else None)
                img = background
            elif img.mode != "RGB":
                img = img.convert("RGB")

            fitted = ImageOps.fit(img, AVATAR_SIZE, method=Image.Resampling.LANCZOS)
            out = io.BytesIO()
            try:
                fitted.save(out, format="WEBP", quality=85, method=6)
                mime = "image/webp"
            except Exception:
                out = io.BytesIO()
                fitted.save(out, format="JPEG", quality=88, optimize=True)
                mime = "image/jpeg"

            encoded = base64.b64encode(out.getvalue()).decode("ascii")
            return f"data:{mime};base64,{encoded}"
    except ValidationError:
        raise
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ValidationError("Uploaded file is not a valid image.") from exc


def process_avatar_data_uri(data_uri: str) -> str:
    """Validate and re-encode a base64 data URI into a 400x400 image."""
    if not data_uri:
        return ""
    if not data_uri.startswith("data:image/") or ";base64," not in data_uri:
        raise ValidationError("Invalid image data URI format.")
    _, b64_part = data_uri.split(";base64,", 1)
    try:
        raw_bytes = base64.b64decode(b64_part, validate=True)
    except Exception as exc:
        raise ValidationError("Invalid base64 image payload.") from exc
    return process_avatar_bytes(raw_bytes)


class DocsSettings(models.Model):
    """Singleton configuration for /docs visibility and scheduling."""

    is_enabled = models.BooleanField(default=True)
    visible_from = models.DateTimeField(null=True, blank=True)
    visible_until = models.DateTimeField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    updated_by = models.CharField(max_length=255, blank=True, default="")

    class Meta:
        verbose_name = "Docs Visibility Settings"
        verbose_name_plural = "Docs Visibility Settings"

    def clean(self):
        super().clean()
        if self.visible_from and self.visible_until and self.visible_from > self.visible_until:
            raise ValidationError("visible_from must be earlier than or equal to visible_until.")

    def evaluate_visibility(self, now=None) -> tuple[str, bool]:
        current = now or timezone.now()
        if not self.is_enabled:
            return "hidden", False
        if self.visible_from and current < self.visible_from:
            return "scheduled", False
        if self.visible_until and current > self.visible_until:
            return "expired", False
        return "public", True

    @classmethod
    def get_solo(cls) -> "DocsSettings":
        obj = cls.objects.order_by("id").first()
        if obj is None:
            obj = cls.objects.create(is_enabled=True)
        return obj


class PitchSection(models.Model):
    """Editable YC-style pitch deck section rendered on /docs."""

    order = models.PositiveIntegerField(default=1)
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=120, unique=True)
    body = models.TextField()
    callout = models.TextField(blank=True, default="")
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.order}. {self.title}"


class TeamMember(models.Model):
    """MediGuard AI team member showcased on /docs."""

    name = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    email = models.EmailField(blank=True, default="")
    avatar_data = models.TextField(blank=True, default="")
    display_order = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return f"{self.name} ({self.role})"
