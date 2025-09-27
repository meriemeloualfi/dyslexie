from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/users/', include('users.urls')),
    path('api/games/', include('apps.game.urls')),
    path('api/stories/', include('apps.stories.urls')),
    path('api/spelling-words/', include('apps.spelling_words.urls')),
    path('api/progress/', include('apps.game.progress.urls')),
    path('api/', include('core.urls')),
]
