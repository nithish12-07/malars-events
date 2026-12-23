"""
Shared validation helpers for uploaded images and customer contact inputs.
"""
import os
import re
from django.conf import settings
from django.core.exceptions import ValidationError
from PIL import Image


def validate_uploaded_image(image_file):
    """Validate image file size, extension, and verify integrity via Pillow."""
    if not image_file:
        return

    max_mb = getattr(settings, "MAX_IMAGE_UPLOAD_MB", 5)
    if getattr(image_file, "size", 0) > max_mb * 1024 * 1024:
        raise ValidationError(f"Image size must not exceed {max_mb} MB.")

    ext = os.path.splitext(image_file.name)[1].lower()
    allowed = getattr(
        settings, "ALLOWED_IMAGE_EXTENSIONS", [".jpg", ".jpeg", ".png", ".webp"]
    )
    if ext not in allowed:
        raise ValidationError(
            f"Unsupported image format '{ext}'. Allowed formats: {', '.join(allowed)}"
        )

    try:
        pos = image_file.tell()
        img = Image.open(image_file)
        img.verify()
        image_file.seek(pos)
    except Exception as exc:
        raise ValidationError("Uploaded file is not a valid image.") from exc


def validate_indian_phone(value: str) -> str:
    """Validate Indian mobile/landline number (10 digits, optional +91 prefix)."""
    cleaned = re.sub(r"[\s\-\(\)]", "", (value or "").strip())
    if cleaned.startswith("+91"):
        cleaned = cleaned[3:]
    elif cleaned.startswith("91") and len(cleaned) == 12:
        cleaned = cleaned[2:]
    elif cleaned.startswith("0") and len(cleaned) == 11:
        cleaned = cleaned[1:]

    if not re.fullmatch(r"[6-9]\d{9}", cleaned):
        raise ValidationError(
            "Please enter a valid 10-digit Indian mobile number."
        )
    return cleaned
