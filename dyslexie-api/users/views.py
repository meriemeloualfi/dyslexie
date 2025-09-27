from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework import generics, permissions, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken
from django.db.models import Avg
from .serializers import CustomTokenObtainPairSerializer, UserSerializer, UserUpdateSerializer, UserPatchSerializer
from .models import User
from core.models import Progress

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class CreateUserView(generics.CreateAPIView):
    permission_classes = [permissions.IsAdminUser]
    serializer_class = UserSerializer

class UserDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserUpdateSerializer

    def get_object(self):
        return self.request.user

class UserListView(generics.ListAPIView):
    permission_classes = [permissions.IsAdminUser]
    serializer_class = UserSerializer
    queryset = User.objects.all()

class TeacherStudentListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role.lower() in ['teacher', 'admin']:
            return User.objects.filter(role__iexact='student')
        return Unauthorized

class DecodeTokenView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        token = request.data.get('token')
        if not token:
            return Response({'error': 'Token is required'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            decoded_token = AccessToken(token)
            user_id = decoded_token.payload.get('user_id')
            user = User.objects.filter(id=user_id).first()
            if not user:
                return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
            return Response(UserSerializer(user).data)
        except Exception as e1:
            try:
                decoded_token = RefreshToken(token)
                user_id = decoded_token.payload.get('user_id')
                user = User.objects.filter(id=user_id).first()
                if not user:
                    return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
                return Response(UserSerializer(user).data)
            except Exception as e2:
                return Response({
                    'error': 'Invalid token',
                    'access_exception': f'{type(e1).__name__}: {str(e1)}',
                    'refresh_exception': f'{type(e2).__name__}: {str(e2)}',
                }, status=status.HTTP_400_BAD_REQUEST)

class AllStudentsProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        if user.role.lower() not in ['teacher', 'admin']:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)

        students = User.objects.filter(role='student')
        progress_data = []

        for student in students:
            progress = Progress.objects.filter(student=student).aggregate(
                average_progress=Avg('progress_percentage')
            )
            
            progress_data.append({
                'student_id': student.id,
                'student_name': student.username,
                'average_progress': progress['average_progress'] or 0
            })

        return Response(progress_data)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'partial_update':
            return UserPatchSerializer
        return UserSerializer

    def update(self, request, *args, **kwargs):
        if request.user.role != 'admin':
            return Response({"detail": "Only admin can update users."}, status=status.HTTP_403_FORBIDDEN)
        return super().update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        if request.user.role != 'admin':
            return Response({"detail": "Only admin can delete users."}, status=status.HTTP_403_FORBIDDEN)
        return super().destroy(request, *args, **kwargs)

class TeacherStudentsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, teacher_id):
        # Only the teacher himself can access this endpoint
        if not (request.user.role == 'teacher' and request.user.id == int(teacher_id)):
            return Response({'detail': 'Permission denied.'}, status=403)
        
        students = User.objects.filter(teacher_id=teacher_id, role='student')
        progress_data = []
        total = 0
        count = 0

        for student in students:
            student_progress = Progress.objects.filter(student=student)
            total_points = sum(progress.progress_type.points for progress in student_progress if progress.progress_type)

            progress_data.append({
                'student_id': student.id,
                'student_name': student.username,
                'total_points': total_points
            })
            total += total_points
            count += 1

        average_points = round(total / count, 2) if count > 0 else 0

        return Response({
            'students_progress': progress_data,
            'average_points': average_points
        })

class DeleteStudentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, student_id):
        if request.user.role != 'admin':
            return Response({"detail": "Only admin can delete students."}, status=status.HTTP_403_FORBIDDEN)
        
        try:
            student = User.objects.get(id=student_id, role='student')
            student.delete()
            return Response({"detail": "Student deleted successfully."}, status=status.HTTP_204_NO_CONTENT)
        except User.DoesNotExist:
            return Response({"detail": "Student not found."}, status=status.HTTP_404_NOT_FOUND)
