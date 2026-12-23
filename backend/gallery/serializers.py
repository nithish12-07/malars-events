"""
Serializers for Gallery Categories and Gallery Photographs.
"""
from rest_framework import serializers
from .models import GalleryCategory, GalleryImage


class GalleryCategorySerializer(serializers.ModelSerializer):
    image_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = GalleryCategory
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "display_order",
            "image_count",
        ]


class GalleryImageSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = GalleryImage
        fields = [
            "id",
            "title",
            "description",
            "category",
            "category_name",
            "category_slug",
            "image_url",
            "alt_text",
            "location_tag",
            "is_sample_image",
            "is_featured",
            "display_order",
            "created_at",
        ]

    def get_image_url(self, obj):
        if not obj.image:
            return None
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.image.url)
        return obj.image.url
