"""
Models for the Dynamic Event Photo Gallery.
"""
from django.db import models
from django.utils.text import slugify
from core.validators import validate_uploaded_image


class GalleryCategory(models.Model):
    """Gallery filter categories representing Tamil Nadu celebrations."""

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["display_order", "name"]
        verbose_name = "Gallery Category"
        verbose_name_plural = "Gallery Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class GalleryImage(models.Model):
    """Dynamic photograph entry managed via Django Admin."""

    category = models.ForeignKey(
        GalleryCategory,
        on_delete=models.CASCADE,
        related_name="images",
    )
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.ImageField(
        upload_to="gallery/",
        validators=[validate_uploaded_image],
        help_text="Upload gallery photo (JPG, PNG, WEBP up to 5MB).",
    )
    alt_text = models.CharField(max_length=255, blank=True)
    location_tag = models.CharField(max_length=120, blank=True, default="Tamil Nadu")
    is_sample_image = models.BooleanField(
        default=True,
        help_text="Checked for initial temporary sample photographs. Unchecks automatically when replaced.",
    )
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-created_at"]
        verbose_name = "Gallery Photograph"
        verbose_name_plural = "Gallery Photographs"

    def save(self, *args, **kwargs):
        if not self.alt_text:
            self.alt_text = f"{self.title} — {self.category.name} by S Malar's Events Supporters"
        super().save(*args, **kwargs)

    def __str__(self):
        sample_tag = " [Sample]" if self.is_sample_image else ""
        return f"{self.title}{sample_tag}"
