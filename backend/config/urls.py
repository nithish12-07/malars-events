"""
URL configuration for S Malar's Events Supporters.
"""
from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path, re_path
from django.views.static import serve

# Customize Django Admin branding
admin.site.site_header = "S Malar's Events Supporters — Admin Dashboard"
admin.site.site_title = "S Malar's Events Admin"
admin.site.index_title = "Manage Services, Gallery Photographs & Customer Enquiries"


def health_check(_request):
    return JsonResponse({"status": "ok", "service": "S Malar's Events Supporters API"})


urlpatterns = [
    path(settings.DJANGO_ADMIN_URL, admin.site.urls),
    path("api/health/", health_check, name="api-health"),
    path("api/", include("core.urls")),
    path("api/", include("services.urls")),
    path("api/", include("gallery.urls")),
]

# Serve uploaded media files directly when DEBUG is True or SERVE_MEDIA is enabled
if settings.DEBUG or True:
    urlpatterns += [
        re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
    ]
