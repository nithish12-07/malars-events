"""
Django Admin configuration for Website Information and Customer Enquiries.
"""
from django.contrib import admin
from django.utils.html import format_html
from .models import CustomerEnquiry, EnquiryService, WebsiteInformation


@admin.register(WebsiteInformation)
class WebsiteInformationAdmin(admin.ModelAdmin):
    list_display = ["company_name", "phone", "email", "location", "updated_at"]
    readonly_fields = ["hero_image_preview", "updated_at"]

    fieldsets = (
        (
            "Company Contact Information",
            {
                "fields": (
                    "company_name",
                    "tagline",
                    "phone",
                    "whatsapp_number",
                    "email",
                    "location",
                    "service_coverage",
                )
            },
        ),
        (
            "Homepage Hero Section",
            {
                "fields": (
                    "hero_heading",
                    "hero_description",
                    "hero_badge",
                    "hero_image",
                    "hero_image_preview",
                    "is_sample_hero_image",
                )
            },
        ),
        (
            "About Us Content",
            {
                "fields": (
                    "about_who_we_are",
                    "about_mission",
                    "about_vision",
                    "about_commitment",
                    "about_why_choose_us",
                    "about_service_coverage",
                    "updated_at",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        # Singleton pattern: allow add only if no record exists yet
        if WebsiteInformation.objects.exists():
            return False
        return super().has_add_permission(request)

    def hero_image_preview(self, obj):
        if obj.hero_image:
            badge = (
                '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#fef3c7;color:#92400e;border-radius:4px;font-size:12px;">Temporary Sample Hero Photo</span>'
                if obj.is_sample_hero_image
                else '<span style="display:inline-block;margin-top:6px;padding:2px 8px;background:#dcfce7;color:#166534;border-radius:4px;font-size:12px;">Custom Uploaded Hero Photo</span>'
            )
            return format_html(
                '<div><img src="{}" style="max-width:360px;max-height:220px;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" /><br/>{}</div>',
                obj.hero_image.url,
                format_html(badge),
            )
        return "No hero photograph uploaded yet."

    hero_image_preview.short_description = "Hero Photo Preview"

    def save_model(self, request, obj, form, change):
        if change and "hero_image" in form.changed_data and "is_sample_hero_image" not in form.changed_data:
            obj.is_sample_hero_image = False
        super().save_model(request, obj, form, change)


class EnquiryServiceInline(admin.TabularInline):
    model = EnquiryService
    extra = 0
    readonly_fields = ["service", "service_name"]
    can_delete = False


@admin.register(CustomerEnquiry)
class CustomerEnquiryAdmin(admin.ModelAdmin):
    list_display = [
        "id",
        "customer_name",
        "mobile_number",
        "event_type",
        "event_date",
        "event_location",
        "requested_services_summary",
        "status",
        "created_at",
    ]
    list_editable = ["status"]
    list_filter = ["status", "event_type", "event_date", "created_at"]
    search_fields = [
        "customer_name",
        "mobile_number",
        "email",
        "event_location",
        "additional_requirements",
    ]
    readonly_fields = [
        "customer_name",
        "mobile_number",
        "email",
        "event_type",
        "event_date",
        "event_location",
        "number_of_guests",
        "additional_requirements",
        "created_at",
        "updated_at",
    ]
    inlines = [EnquiryServiceInline]
    actions = ["mark_contacted", "mark_confirmed", "mark_completed", "mark_cancelled"]

    fieldsets = (
        (
            "Customer Details",
            {
                "fields": (
                    "customer_name",
                    "mobile_number",
                    "email",
                )
            },
        ),
        (
            "Event Details",
            {
                "fields": (
                    "event_type",
                    "event_date",
                    "event_location",
                    "number_of_guests",
                    "additional_requirements",
                )
            },
        ),
        (
            "Follow-Up & Status",
            {
                "fields": (
                    "status",
                    "admin_notes",
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )

    def requested_services_summary(self, obj):
        names = [es.service_name for es in obj.enquiry_services.all()]
        if not names:
            return "-"
        if len(names) <= 2:
            return ", ".join(names)
        return f"{names[0]}, {names[1]} (+{len(names) - 2} more)"

    requested_services_summary.short_description = "Requested Services"

    @admin.action(description="Mark selected enquiries as Contacted")
    def mark_contacted(self, request, queryset):
        queryset.update(status="Contacted")

    @admin.action(description="Mark selected enquiries as Confirmed")
    def mark_confirmed(self, request, queryset):
        queryset.update(status="Confirmed")

    @admin.action(description="Mark selected enquiries as Completed")
    def mark_completed(self, request, queryset):
        queryset.update(status="Completed")

    @admin.action(description="Mark selected enquiries as Cancelled")
    def mark_cancelled(self, request, queryset):
        queryset.update(status="Cancelled")
