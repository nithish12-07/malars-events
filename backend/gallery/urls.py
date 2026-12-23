"""
URL routes for the Gallery app.
"""
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    AdminGalleryImageViewSet,
    PublicGalleryCategoryListView,
    PublicGalleryImageListView,
)

router = DefaultRouter()
router.register(r"admin/gallery", AdminGalleryImageViewSet, basename="admin-gallery")

urlpatterns = [
    path(
        "gallery-categories/",
        PublicGalleryCategoryListView.as_view(),
        name="public-gallery-categories",
    ),
    path("gallery/", PublicGalleryImageListView.as_view(), name="public-gallery-list"),
    path("", include(router.urls)),
]
