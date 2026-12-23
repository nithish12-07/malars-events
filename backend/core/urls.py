"""
URL routes for Core app (Website Info & Customer Enquiries).
"""
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    AdminCustomerEnquiryViewSet,
    PublicCustomerEnquiryCreateView,
    PublicWebsiteInformationView,
)

router = DefaultRouter()
router.register(r"admin/enquiries", AdminCustomerEnquiryViewSet, basename="admin-enquiry")

urlpatterns = [
    path(
        "site-info/",
        PublicWebsiteInformationView.as_view(),
        name="public-site-info",
    ),
    path(
        "enquiries/",
        PublicCustomerEnquiryCreateView.as_view(),
        name="public-enquiry-create",
    ),
    path("", include(router.urls)),
]
