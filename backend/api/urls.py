from django.urls import path
from .views import ScreenshotUploadView, HistoryLogFetchView, VisionAnalyzerView, UserSignupView, UserSigninView, ZipUploadView

urlpatterns = [
    path('upload/', ScreenshotUploadView.as_view(), name='api_screenshot_upload'),
    path('upload-zip/', ZipUploadView.as_view(), name='api_upload_zip'),
    path('history/', HistoryLogFetchView.as_view(), name='api_history_logs_fetch'),
    path('scan-layout/', VisionAnalyzerView.as_view(), name='api_scan_layout'),
    path('auth/signup/', UserSignupView.as_view(), name='api_user_signup'),
    path('auth/signin/', UserSigninView.as_view(), name='api_user_signin'),
]
