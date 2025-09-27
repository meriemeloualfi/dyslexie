from .models import Progress, Game, Story, SpellingWord

def calculate_progress(student):
    total_items = Game.objects.count() + Story.objects.count() + SpellingWord.objects.count()
    completed = Progress.objects.filter(student=student).count()
    return (completed / total_items) * 100 if total_items > 0 else 0

def calculate_student_progress(student_id):
    total_games = Game.objects.count()
    total_stories = Story.objects.count()
    total_words = SpellingWord.objects.count()
    total_exercises = total_games + total_stories + total_words

    completed = Progress.objects.filter(student_id=student_id).count()

    if total_exercises == 0:
        return 0.0
    progress = (completed / total_exercises) * 100
    return round(progress, 2)