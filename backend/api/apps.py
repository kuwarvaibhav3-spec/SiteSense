from django.apps import AppConfig

class ApiConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'api'

    def ready(self):
        """Forces Django to run the live database handshake on server startup."""
        print("[INFO] SiteSense System Engine Initializing...")
        try:
            from . import db
        except Exception as e:
            print(f"[WARNING] Internal Core Database Import Exception: {e}")
