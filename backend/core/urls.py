from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse

def root_health_check(request):
    return JsonResponse({
        "status": "online",
        "system": "SiteSense API Engine",
        "version": "1.0.0",
        "message": "SiteSense Django API Server is running successfully.",
        "endpoints": {
            "history": "/api/history/",
            "upload": "/api/upload/",
            "scan_layout": "/api/scan-layout/",
            "admin": "/admin/"
        }
    })

urlpatterns = [
    path('', root_health_check, name='root_health_check'),
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]

#  Media static files route for public asset serving
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)