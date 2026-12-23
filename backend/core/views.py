"""
Public views for Website Information and Customer Enquiry Submission,
plus private administrator-only API views.
"""
from rest_framework import permissions, status, throttling, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from .emails import send_enquiry_notification
from .models import CustomerEnquiry, WebsiteInformation
from .serializers import (
    AdminCustomerEnquirySerializer,
    CustomerEnquiryCreateSerializer,
    WebsiteInformationSerializer,
)


class EnquiryRateThrottle(throttling.AnonRateThrottle):
    scope = "enquiry"


class PublicWebsiteInformationView(APIView):
    """Public read-only endpoint returning company details and editable page copy."""

    permission_classes = [permissions.AllowAny]

    def get(self, request):
        info = WebsiteInformation.objects.first()
        if not info:
            info = WebsiteInformation.objects.create()
        serializer = WebsiteInformationSerializer(info, context={"request": request})
        return Response(serializer.data)


class PublicCustomerEnquiryCreateView(APIView):
    """
    Public POST-only endpoint allowing any visitor to submit an enquiry without login.
    Never exposes existing enquiries via GET.
    """

    permission_classes = [permissions.AllowAny]
    throttle_classes = [EnquiryRateThrottle]

    def post(self, request):
        serializer = CustomerEnquiryCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        enquiry = serializer.save()
        service_names = getattr(enquiry, "_resolved_service_names", [])

        email_sent = send_enquiry_notification(enquiry, service_names)

        return Response(
            {
                "success": True,
                "enquiry_id": enquiry.id,
                "email_sent": email_sent,
                "message": (
                    "Thank you! Your enquiry has been received by S Malar's Events Supporters. "
                    "Our team will contact you shortly."
                ),
            },
            status=status.HTTP_201_CREATED,
        )


class AdminCustomerEnquiryViewSet(viewsets.ModelViewSet):
    """Private administrator-only viewset for viewing and updating customer enquiries."""

    permission_classes = [permissions.IsAdminUser]
    serializer_class = AdminCustomerEnquirySerializer
    queryset = CustomerEnquiry.objects.prefetch_related("enquiry_services").all()
