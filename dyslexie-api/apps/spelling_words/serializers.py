from rest_framework import serializers
from .models import SpellingWord

class SpellingWordSerializer(serializers.ModelSerializer):
    class Meta:
        model = SpellingWord
        fields = ['id', 'term', 'description', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at'] 