from django.urls import path
from . import views

urlpatterns = [
    path('all-students-progress/', views.AllStudentsProgressView.as_view(), name='all_students_progress'),
] 