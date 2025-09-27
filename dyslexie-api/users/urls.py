from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CustomTokenObtainPairView,
    CreateUserView,
    UserDetailView,
    UserListView,
    TeacherStudentListView,
    DecodeTokenView,
    UserViewSet,
    TeacherStudentsView,
    DeleteStudentView
)

router = DefaultRouter()
router.register(r'', UserViewSet, basename='user')

urlpatterns = [
    path('token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('create/', CreateUserView.as_view(), name='create_user'),
    path('me/', UserDetailView.as_view(), name='user_detail'),
    path('list/', UserListView.as_view(), name='user_list'),
    path('students/', TeacherStudentListView.as_view(), name='teacher_students'),
    path('students/<int:student_id>/', DeleteStudentView.as_view(), name='delete-student'),
    path('decode-token/', DecodeTokenView.as_view(), name='decode_token'),
    path('progress/<int:teacher_id>/', TeacherStudentsView.as_view(), name='teacher_students_progress'),
    path('', include(router.urls)),
] 