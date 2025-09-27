from django.urls import path
from .views import StudentProgressView, SubmitProgressView

urlpatterns = [
    path('<int:student_id>/', StudentProgressView.as_view(), name='student-progress'),
    path('submit/', SubmitProgressView.as_view(), name='submit-progress'),
] 