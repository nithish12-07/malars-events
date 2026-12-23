"""
Email notification helper for new customer enquiries.
If SMTP is not configured or fails, exceptions are caught and logged
so the customer's enquiry remains safely saved in the database.
"""
import logging
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


def send_enquiry_notification(enquiry, service_names: list[str]) -> bool:
    """
    Send email notification to ENQUIRY_NOTIFICATION_EMAIL when SMTP is configured.
    Returns True if email succeeded, False otherwise.
    """
    recipient = getattr(
        settings, "ENQUIRY_NOTIFICATION_EMAIL", "smalarsevents@gmail.com"
    )
    backend = getattr(settings, "EMAIL_BACKEND", "")
    # If using SMTP backend without credentials, skip sending gracefully
    if "smtp" in backend.lower() and not getattr(settings, "EMAIL_HOST_USER", ""):
        logger.info(
            "SMTP credentials not configured; skipping email for enquiry #%s.",
            enquiry.id,
        )
        return False

    services_text = ", ".join(service_names) if service_names else "General Enquiry"
    guests_text = str(enquiry.number_of_guests) if enquiry.number_of_guests else "Not specified"

    subject = (
        f"New Event Enquiry: {enquiry.event_type} from {enquiry.customer_name} "
        f"({enquiry.event_date})"
    )
    body = (
        f"New Customer Enquiry Received — S Malar's Events Supporters\n"
        f"{'=' * 56}\n\n"
        f"Enquiry ID: #{enquiry.id}\n"
        f"Customer Name: {enquiry.customer_name}\n"
        f"Mobile Number: {enquiry.mobile_number}\n"
        f"Email Address: {enquiry.email}\n"
        f"Event Type: {enquiry.event_type}\n"
        f"Event Date: {enquiry.event_date}\n"
        f"Event Location: {enquiry.event_location}\n"
        f"Number of Guests: {guests_text}\n"
        f"Requested Services: {services_text}\n\n"
        f"Additional Requirements:\n{enquiry.additional_requirements or 'None provided'}\n\n"
        f"{'=' * 56}\n"
        f"Log in to the Django Admin Dashboard to update the enquiry status."
    )

    try:
        send_mail(
            subject=subject,
            message=body,
            from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "smalarsevents@gmail.com"),
            recipient_list=[recipient],
            fail_silently=False,
        )
        return True
    except Exception as exc:
        logger.warning(
            "Failed to send notification email for enquiry #%s: %s",
            enquiry.id,
            exc,
        )
        return False
