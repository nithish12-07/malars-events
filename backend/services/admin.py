"""
Django Admin configuration for Service Categories and Event Services.
"""
from django.contrib import admin
from django.utils.html import format_html
from .models import Service, ServiceCategory


@admin.register(ServiceCategory)
class ServiceCategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "display_order", "is_active", "service_count"]
    list_editable = ["display_order", "is_active"]
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ["name", "description"]

    def service_count(self, obj):
        return obj.services.count()

    service_count.short_description = "Services"


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = [
        "thumbnail_preview",
        "name",
        "category",
        "is_featured",
        "is_published",
        "is_sample_image",
        "display_order",
    ]
    list_display_links = ["thumbnail_preview", "name"]
    list_editable = ["is_featured", "is_published", "display_order"]
    list_filter = ["category", "is_published", "is_featured", "is_sample_image"]
    search_fields = ["name", "short_description", "full_description"]
    prepopulated_fields = {"slug": ("name",)}
    readonly_fields = ["image_preview_large", "created_at", "updated_at"]
    fieldsets = (
        (
            "Service Details",
            {
                "fields": (
                    "category",
                    "name",
                    "slug",
                    "short_description",
                    "full_description",
                    "highlights",
                    "ideal_for",
                )
            },
        ),
        (
            "Service Photograph",
            {
                "fields": (
                    "image",
                    "image_preview_large",
                    "image_alt",
                    "is_sample_image",
                )
            },
        ),
        (
            "Visibility & Ordering",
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
                '<img src="{}" alt="{}" style="width:56px;height:40px;object-fit:cover;border-radius:6px;" />',
                obj.image.url,
                obj.name,
            )
        return "No image"

    thumbnail_preview.short_description = "Photo"

    def image_preview_large(self, obj):
        if obj.image:
            badge = (
                '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#fef3c7;color:#92400e;border-radius:4px;font-size:12px;">Temporary Sample Photo — Upload your own photo above to replace</span>'
                if obj.is_sample_image
                else '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#dcfce7;color:#166534;border-radius:4px;font-size:12px;">Custom Uploaded Photo</span>'
            )
            return format_html(
                '<div><img src="{}" style="max-width:320px;max-height:220px;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" /><br/>{}</div>',
                obj.image.url,
                format_html(badge),
            )
        return "No image uploaded yet."

    image_preview_large.short_description = "Current Image Preview"

    def save_model(self, request, obj, form, change):
        # Automatically mark as custom photo when admin uploads a new image
        if change and "image" in form.changed_data and "is_sample_image" not in form.changed_data:
            obj.is_sample_image = False
        super().save_model(request, obj, form, change)
