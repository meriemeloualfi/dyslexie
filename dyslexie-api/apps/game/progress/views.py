from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.models import Game, Progress, ProgressType, Story, SpellingWord
from users.models import User
from rest_framework import status
from django.conf import settings
from cryptography.fernet import Fernet, InvalidToken

fernet = Fernet(settings.GAME_ENCRYPTION_KEY.encode())

def encrypt_game_id(game_id):
    return fernet.encrypt(str(game_id).encode()).decode()

def decrypt_game_token(token):
    try:
        return int(fernet.decrypt(token.encode()).decode())
    except (InvalidToken, ValueError):
        return None

class StudentProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, student_id):
        user = request.user
        if not (
            user.role == 'admin' or
            (user.role == 'teacher' and user.students.filter(id=student_id).exists()) or
            (user.role == 'student' and user.id == student_id)
        ):
            return Response({"detail": "Permission denied."}, status=403)

        try:
            student = User.objects.get(id=student_id, role='student')
            student_progress = Progress.objects.filter(student=student)
            total_points = sum(progress.progress_type.points for progress in student_progress if progress.progress_type)
            return Response({
                "student_id": student.id,
                "student_name": student.username,
                "total_points": total_points
            })
        except User.DoesNotExist:
            return Response({"detail": "Student not found."}, status=404)

class SubmitProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        progress_type = request.data.get('type')  

        if not progress_type:
            return Response({
                'detail': 'type is required.'
            }, status=status.HTTP_400_BAD_REQUEST)

        
        student = request.user
        if getattr(student, 'role', None) != 'student':
            return Response({
                'detail': 'Only students can submit progress.'
            }, status=status.HTTP_403_FORBIDDEN)

       
        try:
            progress_type_obj = ProgressType.objects.get(type=progress_type)
        except ProgressType.DoesNotExist:
            return Response({
                'detail': f'Invalid progress type. Must be one of: reading, game, spelling'
            }, status=status.HTTP_400_BAD_REQUEST)

      
       

        
        progress = Progress.objects.create(
            student=student,
            progress_type=progress_type_obj
        )

        return Response({
            'detail': 'Progress submitted successfully.',
            'points_earned': progress_type_obj.points,
            'total_progress': student.total_progress
        }, status=status.HTTP_201_CREATED)