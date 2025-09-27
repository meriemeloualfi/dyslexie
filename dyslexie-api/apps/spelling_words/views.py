from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from core.permissions import IsAdmin, IsTeacher
from rest_framework.permissions import BasePermission
from .models import SpellingWord
from .serializers import SpellingWordSerializer

class IsAdminOrTeacher(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and getattr(request.user, 'role', None) in ['admin', 'teacher']

class SpellingWordViewSet(viewsets.ModelViewSet):
    queryset = SpellingWord.objects.all()
    serializer_class = SpellingWordSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'destroy']:
            permission_classes = [IsAdminOrTeacher]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        return SpellingWord.objects.all().order_by('term') 