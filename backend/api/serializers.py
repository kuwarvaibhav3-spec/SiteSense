from rest_framework import serializers

class ScreenshotUploadSerializer(serializers.Serializer):
    """
    Validates the incoming multipart form-data request payload.
    Checks whether a correct and valid image binary file is present under the 'screenshot' key.
    """
    screenshot = serializers.ImageField(
        required=True,
        error_messages={
            'required': 'Please provide a valid website screenshot image file for analysis.',
            'invalid': 'The uploaded file is corrupted or this file format is not supported (only PNG, JPG, JPEG are supported).'
        }
    )