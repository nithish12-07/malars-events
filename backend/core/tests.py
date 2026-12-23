"""
Automated tests for S Malar's Events Supporters backend APIs and security boundaries.
"""
import shutil
import tempfile
from datetime import date, timedelta
from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from rest_framework import status
from rest_framework.test import APIClient
from gallery.models import GalleryCategory, GalleryImage
from services.models import Service, ServiceCategory
from .models import CustomerEnquiry, WebsiteInformation


TINY_PNG = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
    b"\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDATx\x9cc```\x00\x00"
    b"\x00\x04\x00\x01\xf6\x178U\x00\x00\x00\x00IEND\xaeB`\x82"
)


_TEST_MEDIA = tempfile.mkdtemp(prefix="smalars_test_media_")


@override_settings(MEDIA_ROOT=_TEST_MEDIA)
class PublicAccessAndSecurityTests(TestCase):
    @classmethod
    def tearDownClass(cls):
        super().tearDownClass()
        shutil.rmtree(_TEST_MEDIA, ignore_errors=True)
    def setUp(self):
        self.client = APIClient()
        self.site_info = WebsiteInformation.objects.create()
        self.svc_cat = ServiceCategory.objects.create(
            name="Wedding and Traditional Services",
            slug="wedding-and-traditional-services",
            display_order=1,
        )
        self.service = Service.objects.create(
            category=self.svc_cat,
            name="Welcome Girls",
            slug="welcome-girls",
            short_description="Traditional Tamil women in silk sarees welcoming guests.",
            full_description="Warm guest welcoming in traditional attire.",
            is_featured=True,
            is_published=True,
        )
        self.unpublished_service = Service.objects.create(
            category=self.svc_cat,
            name="Draft Service",
            slug="draft-service",
            short_description="Hidden",
            full_description="Hidden",
            is_published=False,
        )
        self.gal_cat = GalleryCategory.objects.create(
            name="Tamil Weddings", slug="tamil-weddings", display_order=1
        )
        self.gal_img = GalleryImage.objects.create(
            category=self.gal_cat,
            title="Traditional Tamil Wedding Welcome",
            image=SimpleUploadedFile("test.png", TINY_PNG, content_type="image/png"),
            is_published=True,
        )
        self.admin_user = User.objects.create_superuser(
            username="admin", email="admin@smalarsevents.com", password="StrongPass123!"
        )

    def test_public_endpoints_accessible_without_login(self):
        for url in [
            "/api/health/",
            "/api/site-info/",
            "/api/service-categories/",
            "/api/services/",
            "/api/services/welcome-girls/",
            "/api/gallery-categories/",
            "/api/gallery/",
        ]:
            resp = self.client.get(url)
            self.assertEqual(resp.status_code, status.HTTP_200_OK, f"Failed on {url}")

        # Unpublished services must not appear in public API
        names = [item["name"] for item in self.client.get("/api/services/").json()]
        self.assertIn("Welcome Girls", names)
        self.assertNotIn("Draft Service", names)

    def test_private_enquiries_not_exposed_publicly(self):
        # GET on public /api/enquiries/ must not return enquiries
        resp = self.client.get("/api/enquiries/")
        self.assertEqual(resp.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)

        # Admin API routes must deny anonymous users
        for admin_url in [
            "/api/admin/enquiries/",
            "/api/admin/services/",
            "/api/admin/gallery/",
        ]:
            resp = self.client.get(admin_url)
            self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN)

    def test_public_enquiry_submission_and_validation(self):
        future_date = (date.today() + timedelta(days=30)).isoformat()
        payload = {
            "customer_name": "Karthik Raja",
            "mobile_number": "9876543210",
            "email": "karthik@example.com",
            "event_type": "Wedding",
            "event_date": future_date,
            "event_location": "Trichy, Tamil Nadu",
            "number_of_guests": 400,
            "additional_requirements": "Need 4 welcome girls and 2 aarthi plates.",
            "selected_service_ids": [self.service.id],
            "website": "",
        }
        resp = self.client.post("/api/enquiries/", payload, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED)
        self.assertTrue(resp.data["success"])
        self.assertEqual(CustomerEnquiry.objects.count(), 1)
        enquiry = CustomerEnquiry.objects.first()
        self.assertEqual(enquiry.enquiry_services.count(), 1)
        self.assertEqual(enquiry.status, "Pending")

    def test_honeypot_blocks_spam_bots(self):
        future_date = (date.today() + timedelta(days=15)).isoformat()
        payload = {
            "customer_name": "Bot User",
            "mobile_number": "9876543210",
            "email": "bot@example.com",
            "event_type": "Wedding",
            "event_date": future_date,
            "event_location": "Chennai",
            "selected_service_ids": [self.service.id],
            "website": "http://spam.example.com",
        }
        resp = self.client.post("/api/enquiries/", payload, format="json")
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(CustomerEnquiry.objects.count(), 0)

    def test_admin_can_view_and_update_enquiries(self):
        enquiry = CustomerEnquiry.objects.create(
            customer_name="Meena Sundaram",
            mobile_number="9876543211",
            email="meena@example.com",
            event_type="Reception",
            event_date=date.today() + timedelta(days=20),
            event_location="Madurai",
        )
        self.client.force_authenticate(user=self.admin_user)
        resp = self.client.get("/api/admin/enquiries/")
        self.assertEqual(resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(resp.data), 1)

        patch_resp = self.client.patch(
            f"/api/admin/enquiries/{enquiry.id}/",
            {"status": "Confirmed"},
            format="json",
        )
        self.assertEqual(patch_resp.status_code, status.HTTP_200_OK)
        enquiry.refresh_from_db()
        self.assertEqual(enquiry.status, "Confirmed")
