"""
Models for Event Service Categories and Individual Event Services.
"""
from django.db import models
from django.utils.text import slugify
from core.validators import validate_uploaded_image


class ServiceCategory(models.Model):
    """Category grouping for S Malar's Events Supporters offerings."""

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    description = models.TextField(blank=True)
    icon_name = models.CharField(
        max_length=50,
        default="Sparkles",
        help_text="Lucide icon name used on the frontend (e.g., HeartHandshake, Palette, Music).",
    )
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "name"]
        verbose_name = "Service Category"
        verbose_name_plural = "Service Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Service(models.Model):
    """Individual event support service managed dynamically in Django Admin."""

    category = models.ForeignKey(
        ServiceCategory,
        on_delete=models.CASCADE,
        related_name="services",
    )
    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True, blank=True)
    short_description = models.CharField(max_length=280)
    full_description = models.TextField()
    highlights = models.JSONField(
        default=list,
        blank=True,
        help_text='List of key highlights, e.g. ["Traditional silk saree attire", "Warm guest reception"].',
    )
    ideal_for = models.CharField(
        max_length=255,
        blank=True,
        default="Weddings, Receptions, Family & Cultural Events",
    )
    image = models.ImageField(
        upload_to="services/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
        help_text="Upload service photo (JPG, PNG, WEBP up to 5MB).",
    )
    image_alt = models.CharField(max_length=255, blank=True)
    is_sample_image = models.BooleanField(
        default=True,
        help_text="Indicates whether this service currently uses a temporary sample photograph.",
    )
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["category__display_order", "display_order", "name"]
        verbose_name = "Event Service"
        verbose_name_plural = "Event Services"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        if not self.image_alt:
            self.image_alt = f"{self.name} — S Malar's Events Supporters, Trichy & Tamil Nadu"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.category.name})"
