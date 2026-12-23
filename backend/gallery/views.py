"""
Public read-only API views for Gallery Categories and Photographs,
plus administrator-only management viewset.
"""
from django.db.models import Count, Q
from rest_framework import generics, permissions, viewsets
from .models import GalleryCategory, GalleryImage
from .serializers import GalleryCategorySerializer, GalleryImageSerializer


class PublicGalleryCategoryListView(generics.ListAPIView):
    """Public list of active gallery categories with published photograph counts."""

    permission_classes = [permissions.AllowAny]
    serializer_class = GalleryCategorySerializer

    def get_queryset(self):
        return (
            GalleryCategory.objects.filter(is_active=True)
            .annotate(
                image_count=Count(
                    "images", filter=Q(images__is_published=True)
                )
            )
            .order_by("display_order", "name")
        )


class PublicGalleryImageListView(generics.ListAPIView):
    """Public list of published gallery photographs filterable by category or featured flag."""

    permission_classes = [permissions.AllowAny]
    serializer_class = GalleryImageSerializer

    def get_queryset(self):
        qs = GalleryImage.objects.select_related("category").filter(
            is_published=True, category__is_active=True
        )
        category_slug = self.request.query_params.get("category")
        featured = self.request.query_params.get("featured")

        if category_slug and category_slug != "all":
            qs = qs.filter(category__slug=category_slug)
        if featured in ("true", "1", "yes"):
            qs = qs.filter(is_featured=True)

        return qs.order_by("display_order", "-created_at")


class AdminGalleryImageViewSet(viewsets.ModelViewSet):
    """Private administrator-only viewset for uploading, editing, and deleting gallery images."""

    permission_classes = [permissions.IsAdminUser]
    serializer_class = GalleryImageSerializer
    queryset = GalleryImage.objects.select_related("category").all()
