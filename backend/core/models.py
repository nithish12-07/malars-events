"""
Core models for Website Information and Customer Enquiries.
"""
from django.db import models
from core.validators import validate_indian_phone, validate_uploaded_image


class WebsiteInformation(models.Model):
    """Public company details and editable website copy managed by Admin."""

    company_name = models.CharField(
        max_length=150, default="S Malar's Events Supporters"
    )
    tagline = models.CharField(
        max_length=200, default="We make your events delightful!"
    )
    phone = models.CharField(max_length=20, default="7373502345")
    whatsapp_number = models.CharField(max_length=20, default="917373502345")
    email = models.EmailField(default="smalarsevents@gmail.com")
    location = models.CharField(max_length=150, default="Trichy, Tamil Nadu, India")
    service_coverage = models.CharField(
        max_length=150, default="All over Tamil Nadu"
    )
    hero_heading = models.CharField(
        max_length=200,
        default="Make Every Celebration Special With Us!",
    )
    hero_description = models.TextField(
        default=(
            "From traditional Tamil weddings to exciting birthday celebrations, "
            "S Malar's Events Supporters brings hospitality, creativity, entertainment "
            "and reliable event support to your special occasions."
        )
    )
    hero_badge = models.CharField(
        max_length=150,
        default="Based in Trichy | Serving Across Tamil Nadu.",
    )
    hero_image = models.ImageField(
        upload_to="site/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
        help_text="Homepage hero photograph (Tamil wedding / traditional event).",
    )
    is_sample_hero_image = models.BooleanField(
        default=True,
        help_text="Indicates whether the hero photograph is a temporary sample image.",
    )
    about_who_we_are = models.TextField(
        default=(
            "S Malar's Events Supporters is a dedicated event support team based in Trichy, "
            "serving families, institutions, and event hosts across Tamil Nadu. We specialize "
            "in traditional guest welcoming, ceremonial support, artistic stalls, entertainment "
            "coordination, and trained on-ground event manpower so hosts can enjoy their celebration stress-free."
        )
    )
    about_mission = models.TextField(
        default=(
            "To bring warmth, cultural authenticity, creativity, and dependable coordination "
            "to every function—from intimate family rituals to grand wedding receptions—ensuring "
            "every guest feels genuinely welcomed and cared for."
        )
    )
    about_vision = models.TextField(
        default=(
            "To be Tamil Nadu's most trusted event support partner, admired for respectful "
            "hospitality, vibrant stalls, joyful entertainment, and seamless execution."
        )
    )
    about_commitment = models.TextField(
        default=(
            "We focus exclusively on event hospitality, traditional ceremony support, art and "
            "entertainment, stalls, and venue support manpower. We coordinate smoothly alongside "
            "your chosen venue, catering, and stage decoration teams without overlap."
        )
    )
    about_why_choose_us = models.TextField(
        default=(
            "Courteous and well-attired teams in traditional South Indian or formal dress codes, "
            "customizable service bundles tailored to your event schedule, transparent coordination, "
            "and coverage across all districts of Tamil Nadu."
        )
    )
    about_service_coverage = models.TextField(
        default=(
            "Headquartered in Trichy (Tiruchirappalli), our event support crews travel across "
            "Chennai, Coimbatore, Madurai, Salem, Thanjavur, Kumbakonam, Erode, Tirunelveli, "
            "Vellore, Karur, Dindigul, Pudukkottai, and surrounding towns across Tamil Nadu."
        )
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Website Information"
        verbose_name_plural = "Website Information"

    def __str__(self):
        return self.company_name


class CustomerEnquiry(models.Model):
    """Customer enquiry submitted via the public enquiry form (no login required)."""

    EVENT_TYPE_CHOICES = [
        ("Wedding", "Wedding"),
        ("Reception", "Reception"),
        ("Engagement", "Engagement"),
        ("Birthday", "Birthday"),
        ("Baby Shower", "Baby Shower"),
        ("Corporate Event", "Corporate Event"),
        ("College Function", "College Function"),
        ("Cultural Event", "Cultural Event"),
        ("Other", "Other"),
    ]

    STATUS_CHOICES = [
        ("Pending", "Pending"),
        ("Contacted", "Contacted"),
        ("Confirmed", "Confirmed"),
        ("Completed", "Completed"),
        ("Cancelled", "Cancelled"),
    ]

    customer_name = models.CharField(max_length=120)
    mobile_number = models.CharField(
        max_length=20, validators=[validate_indian_phone]
    )
    email = models.EmailField()
    event_type = models.CharField(max_length=50, choices=EVENT_TYPE_CHOICES)
    event_date = models.DateField()
    event_location = models.CharField(max_length=200)
    number_of_guests = models.PositiveIntegerField(null=True, blank=True)
    additional_requirements = models.TextField(blank=True)
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="Pending"
    )
    admin_notes = models.TextField(
        blank=True,
        help_text="Internal follow-up notes visible only to administrators.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Customer Enquiry"
        verbose_name_plural = "Customer Enquiries"

    def __str__(self):
        return f"{self.customer_name} — {self.event_type} ({self.event_date}) [{self.status}]"


class EnquiryService(models.Model):
    """Many-to-many join records linking an enquiry to one or more requested services."""

    enquiry = models.ForeignKey(
        CustomerEnquiry,
        on_delete=models.CASCADE,
        related_name="enquiry_services",
    )
    service = models.ForeignKey(
        "services.Service",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="enquiry_services",
    )
    service_name = models.CharField(max_length=150)

    class Meta:
        verbose_name = "Requested Service"
        verbose_name_plural = "Requested Services"

    def __str__(self):
        return f"{self.service_name} (Enquiry #{self.enquiry_id})"
