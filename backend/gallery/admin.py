"""
Django Admin configuration for Gallery Categories and Photographs.
Supports uploading, replacing, deleting, reordering, featuring, and publishing/unpublishing.
"""
from django.contrib import admin
from django.utils.html import format_html
from .models import GalleryCategory, GalleryImage


@admin.register(GalleryCategory)
class GalleryCategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "display_order", "is_active", "image_count"]
    list_editable = ["display_order", "is_active"]
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ["name"]

    def image_count(self, obj):
        return obj.images.count()

    image_count.short_description = "Photographs"


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = [
        "thumbnail_preview",
        "title",
        "category",
        "location_tag",
        "is_featured",
        "is_published",
        "is_sample_image",
        "display_order",
        "created_at",
    ]
    list_display_links = ["thumbnail_preview", "title"]
    list_editable = ["is_featured", "is_published", "display_order"]
    list_filter = ["category", "is_published", "is_featured", "is_sample_image"]
    search_fields = ["title", "description", "location_tag"]
    readonly_fields = ["image_preview_large", "created_at", "updated_at"]
    actions = ["mark_published", "mark_unpublished", "mark_featured", "unmark_featured"]

    fieldsets = (
        (
            "Photograph Details",
            {
                "fields": (
                    "category",
                    "title",
                    "description",
                    "location_tag",
                )
            },
        ),
        (
            "Image Upload & Preview",
            {
                "fields": (
                    "image",
                    "image_preview_large",
                    "alt_text",
                    "is_sample_image",
                )
            },
        ),
        (
            "Publishing & Ordering",
            {
                "fields": (
                    "is_published",
                    "is_featured",
                    "display_order",
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )

    def thumbnail_preview(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" alt="{}" style="width:64px;height:44px;object-fit:cover;border-radius:6px;" />',
                obj.image.url,
                obj.title,
            )
        return "No image"

    thumbnail_preview.short_description = "Photo"

    def image_preview_large(self, obj):
        if obj.image:
            badge = (
                '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#fef3c7;color:#92400e;border-radius:4px;font-size:12px;">Temporary Sample Photo — Upload your real business photo above to replace</span>'
                if obj.is_sample_image
                else '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#dcfce7;color:#166534;border-radius:4px;font-size:12px;">Custom Uploaded Photo</span>'
            )
            return format_html(
                '<div><img src="{}" style="max-width:360px;max-height:240px;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" /><br/>{}</div>',
                obj.image.url,
                format_html(badge),
            )
        return "No photograph uploaded."

    image_preview_large.short_description = "Preview"

    @admin.action(description="Publish selected photographs")
    def mark_published(self, request, queryset):
        queryset.update(is_published=True)

    @admin.action(description="Unpublish selected photographs")
    def mark_unpublished(self, request, queryset):
        queryset.update(is_published=False)

    @admin.action(description="Mark selected photographs as Featured")
    def mark_featured(self, request, queryset):
        queryset.update(is_featured=True)

    @admin.action(description="Remove Featured flag from selected photographs")
    def unmark_featured(self, request, queryset):
        queryset.update(is_featured=False)

    def save_model(self, request, obj, form, change):
        if change and "image" in form.changed_data and "is_sample_image" not in form.changed_data:
            obj.is_sample_image = False
        super().save_model(request, obj, form, change)
