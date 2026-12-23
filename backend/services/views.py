"""
Public read-only API views for Services and Service Categories,
plus admin-protected management endpoints.
"""
from django.db.models import Count, Q
from rest_framework import generics, permissions, viewsets
from .models import Service, ServiceCategory
from .serializers import ServiceCategorySerializer, ServiceSerializer


class PublicServiceCategoryListView(generics.ListAPIView):
    """Public list of active service categories with published service counts."""

    permission_classes = [permissions.AllowAny]
    serializer_class = ServiceCategorySerializer

    def get_queryset(self):
        return (
            ServiceCategory.objects.filter(is_active=True)
            .annotate(
                service_count=Count(
                    "services", filter=Q(services__is_published=True)
                )
            )
            .order_by("display_order", "name")
        )


class PublicServiceListView(generics.ListAPIView):
    """Public list of published services with optional category, featured, and search filters."""

    permission_classes = [permissions.AllowAny]
    serializer_class = ServiceSerializer

    def get_queryset(self):
        qs = Service.objects.select_related("category").filter(
            is_published=True, category__is_active=True
        )
        category_slug = self.request.query_params.get("category")
        featured = self.request.query_params.get("featured")
        search = self.request.query_params.get("search")

        if category_slug and category_slug != "all":
            qs = qs.filter(category__slug=category_slug)
        if featured in ("true", "1", "yes"):
            qs = qs.filter(is_featured=True)
        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(short_description__icontains=search)
                | Q(full_description__icontains=search)
                | Q(category__name__icontains=search)
            )
        return qs.order_by("category__display_order", "display_order", "name")


class PublicServiceDetailView(generics.RetrieveAPIView):
    """Public detail endpoint for a single published service by slug."""

    permission_classes = [permissions.AllowAny]
    serializer_class = ServiceSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Service.objects.select_related("category").filter(
            is_published=True, category__is_active=True
        )


class AdminServiceViewSet(viewsets.ModelViewSet):
    """Private administrator-only viewset for managing services."""

    permission_classes = [permissions.IsAdminUser]
    serializer_class = ServiceSerializer
    queryset = Service.objects.select_related("category").all()
