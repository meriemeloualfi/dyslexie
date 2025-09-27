from django.db import models
from django.conf import settings

class Game(models.Model):
    title = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    creator = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='created_games', null=True, blank=True)
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='teacher_games', null=True, blank=True)

    def __str__(self):
        return self.title

class Story(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    level = models.IntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class SpellingWord(models.Model):
    term = models.CharField(max_length=100)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.term

class ProgressType(models.Model):
    TYPE_CHOICES = (
        ('reading', 'Reading'),
        ('spelling', 'Spelling'),
        ('word-game', 'Word-game'),
    )
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, unique=True)
    points = models.IntegerField()

    def __str__(self):
        return f"{self.type} ({self.points} points)"

    @classmethod
    def get_points(cls, type_name):
        try:
            return cls.objects.get(type=type_name).points
        except cls.DoesNotExist:
            return 0

class Progress(models.Model):
    student = models.ForeignKey('users.User', on_delete=models.CASCADE, limit_choices_to={'role': 'student'})
    progress_type = models.ForeignKey(ProgressType, on_delete=models.CASCADE, null=True, blank=True)
    game = models.ForeignKey(Game, on_delete=models.CASCADE, null=True, blank=True)
    story = models.ForeignKey(Story, on_delete=models.CASCADE, null=True, blank=True)
    word = models.ForeignKey(SpellingWord, on_delete=models.CASCADE, null=True, blank=True)
    completed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} - {self.progress_type.type if self.progress_type else 'Unknown'}"

    def save(self, *args, **kwargs):
        # Update student's total progress when saving
        if not self.pk:  # Only on creation
            if self.progress_type:  # Only update if progress_type is set
                self.student.total_progress += self.progress_type.points
                self.student.save()
        super().save(*args, **kwargs)

class GamePair(models.Model):
    game = models.ForeignKey(Game, related_name='pairs', on_delete=models.CASCADE)
    text = models.CharField(max_length=255)
    image_url = models.URLField()

    def __str__(self):
        return f"{self.text} - {self.image_url}"