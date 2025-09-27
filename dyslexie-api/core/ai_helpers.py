from .models import Story, SpellingWord
import random

def suggest_stories(user):
    all_stories = Story.objects.all()
    return random.sample(list(all_stories), min(3, len(all_stories)))

def suggest_words(user):
    all_words = SpellingWord.objects.all()
    return random.sample(list(all_words), min(5, len(all_words)))