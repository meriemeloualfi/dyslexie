from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Game, Story, SpellingWord, Progress
from .serializers import GameSerializer, StorySerializer, SpellingWordSerializer
from users.models import User
from core.permissions import IsAdminOrTeacher

class GameListView(generics.ListCreateAPIView):
    queryset = Game.objects.all()
    serializer_class = GameSerializer
    permission_classes = [IsAdminOrTeacher]

class GameDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Game.objects.all()
    serializer_class = GameSerializer
    permission_classes = [IsAdminOrTeacher]

class StoryListView(generics.ListCreateAPIView):
    queryset = Story.objects.all()
    serializer_class = StorySerializer
    permission_classes = [IsAdminOrTeacher]

class StoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Story.objects.all()
    serializer_class = StorySerializer
    permission_classes = [IsAdminOrTeacher]

class SpellingWordListView(generics.ListCreateAPIView):
    queryset = SpellingWord.objects.all()
    serializer_class = SpellingWordSerializer
    permission_classes = [IsAdminOrTeacher]

class SpellingWordDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = SpellingWord.objects.all()
    serializer_class = SpellingWordSerializer
    permission_classes = [IsAdminOrTeacher]

class AllStudentsProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        if user.role.lower() not in ['teacher', 'admin']:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)

        students = User.objects.filter(role='student')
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