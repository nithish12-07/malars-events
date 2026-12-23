"""
URL routes for the Services app.
"""
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    AdminServiceViewSet,
    PublicServiceCategoryListView,
    PublicServiceDetailView,
    PublicServiceListView,
)

router = DefaultRouter()
router.register(r"admin/services", AdminServiceViewSet, basename="admin-service")

urlpatterns = [
    path(
        "service-categories/",
        PublicServiceCategoryListView.as_view(),
        name="public-service-categories",
    ),
    path("services/", PublicServiceListView.as_view(), name="public-services-list"),
    path(
        "services/<slug:slug>/",
        PublicServiceDetailView.as_view(),
        name="public-service-detail",
    ),
    path("", include(router.urls)),
]
