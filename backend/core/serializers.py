"""
Serializers for Website Information and Public Customer Enquiries.
"""
from datetime import date
from rest_framework import serializers
from services.models import Service
from .models import CustomerEnquiry, EnquiryService, WebsiteInformation
from .validators import validate_indian_phone


class WebsiteInformationSerializer(serializers.ModelSerializer):
    hero_image_url = serializers.SerializerMethodField()

    class Meta:
        model = WebsiteInformation
        fields = [
            "company_name",
            "tagline",
            "phone",
            "whatsapp_number",
            "email",
            "location",
            "service_coverage",
            "hero_heading",
            "hero_description",
            "hero_badge",
            "hero_image_url",
            "is_sample_hero_image",
            "about_who_we_are",
            "about_mission",
            "about_vision",
            "about_commitment",
            "about_why_choose_us",
            "about_service_coverage",
        ]

    def get_hero_image_url(self, obj):
        if not obj.hero_image:
            return None
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.hero_image.url)
        return obj.hero_image.url


class CustomerEnquiryCreateSerializer(serializers.ModelSerializer):
    """Serializer for public customer enquiry submissions (no login required)."""

    selected_service_ids = serializers.ListField(
        child=serializers.IntegerField(min_value=1),
        required=False,
        default=list,
        write_only=True,
    )
    selected_service_names = serializers.ListField(
        child=serializers.CharField(max_length=150),
        required=False,
        default=list,
        write_only=True,
    )
    # Honeypot anti-spam field — real visitors leave this blank
    website = serializers.CharField(
        required=False, allow_blank=True, write_only=True, default=""
    )

    class Meta:
        model = CustomerEnquiry
        fields = [
            "customer_name",
            "mobile_number",
            "email",
            "event_type",
            "event_date",
            "event_location",
            "number_of_guests",
            "additional_requirements",
            "selected_service_ids",
            "selected_service_names",
            "website",
        ]

    def validate_website(self, value):
        if value and value.strip():
            raise serializers.ValidationError("Spam submission detected.")
        return ""

    def validate_customer_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Please enter your full name.")
        return cleaned

    def validate_mobile_number(self, value):
        return validate_indian_phone(value)

    def validate_event_date(self, value):
        if value < date.today():
            raise serializers.ValidationError("Event date cannot be in the past.")
        return value

    def validate_event_location(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Please enter the event city or venue location.")
        return cleaned

    def validate(self, attrs):
        service_ids = attrs.get("selected_service_ids") or []
        service_names = [s.strip() for s in (attrs.get("selected_service_names") or []) if s.strip()]
        if not service_ids and not service_names:
            raise serializers.ValidationError(
                {"selected_service_ids": "Please select at least one service for your enquiry."}
            )
        return attrs

    def create(self, validated_data):
        service_ids = validated_data.pop("selected_service_ids", [])
        extra_names = [
            name.strip()
            for name in validated_data.pop("selected_service_names", [])
            if name.strip()
        ]
        validated_data.pop("website", None)

        enquiry = CustomerEnquiry.objects.create(**validated_data)

        resolved_names = []
        if service_ids:
            services = Service.objects.filter(id__in=service_ids, is_published=True)
            for svc in services:
                EnquiryService.objects.create(
                    enquiry=enquiry,
                    service=svc,
                    service_name=svc.name,
                )
                resolved_names.append(svc.name)

        existing_lower = {name.lower() for name in resolved_names}
        for name in extra_names:
            if name.lower() not in existing_lower:
                EnquiryService.objects.create(
                    enquiry=enquiry,
                    service=None,
                    service_name=name,
                )
                resolved_names.append(name)
                existing_lower.add(name.lower())

        enquiry._resolved_service_names = resolved_names
        return enquiry


class EnquiryServiceReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = EnquiryService
        fields = ["id", "service", "service_name"]


class AdminCustomerEnquirySerializer(serializers.ModelSerializer):
    """Administrator-only serializer exposing full enquiry details."""

    enquiry_services = EnquiryServiceReadSerializer(many=True, read_only=True)

    class Meta:
        model = CustomerEnquiry
        fields = [
            "id",
            "customer_name",
            "mobile_number",
            "email",
            "event_type",
            "event_date",
            "event_location",
            "number_of_guests",
            "additional_requirements",
            "status",
            "admin_notes",
            "enquiry_services",
            "created_at",
            "updated_at",
        ]
