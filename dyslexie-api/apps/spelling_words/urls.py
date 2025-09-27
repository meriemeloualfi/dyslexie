from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SpellingWordViewSet

router = DefaultRouter()
router.register(r'', SpellingWordViewSet)

urlpatterns = [
    path('', include(router.urls)),
] 