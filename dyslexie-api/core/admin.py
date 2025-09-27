from django.contrib import admin
from .models import Game, Story, SpellingWord, Progress, GamePair

admin.site.register(Game)
admin.site.register(Story)
admin.site.register(SpellingWord)
admin.site.register(Progress)
admin.site.register(GamePair) 