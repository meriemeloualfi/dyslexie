from rest_framework import serializers
from .models import Game, Story, SpellingWord, Progress, GamePair

class GamePairSerializer(serializers.ModelSerializer):
    class Meta:
        model = GamePair
        fields = ['id', 'text', 'image_url']

class GameSerializer(serializers.ModelSerializer):
    pairs = GamePairSerializer(many=True)

    class Meta:
        model = Game
        fields = ['id', 'title', 'pairs', 'created_at', 'updated_at']

    def create(self, validated_data):
        pairs_data = validated_data.pop('pairs', [])
        game = Game.objects.create(**validated_data)
        for pair_data in pairs_data:
            GamePair.objects.create(game=game, **pair_data)
        return game

    def update(self, instance, validated_data):
        pairs_data = validated_data.pop('pairs', None)
        instance.title = validated_data.get('title', instance.title)
        instance.save()
        if pairs_data is not None:
            instance.pairs.all().delete()
            for pair_data in pairs_data:
                GamePair.objects.create(game=instance, **pair_data)
        return instance

class StorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Story
        fields = ['id', 'title', 'content', 'level', 'created_at', 'updated_at']

class SpellingWordSerializer(serializers.ModelSerializer):
    class Meta:
        model = SpellingWord
        fields = ['id', 'term', 'description', 'created_at', 'updated_at']

class ProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Progress
        fields = ['id', 'student', 'game', 'story', 'word', 'completed_at']
        read_only_fields = ['student']

    def create(self, validated_data):
        request = self.context.get('request')
        pairs_data = validated_data.pop('pairs')
        game = Game.objects.create(**validated_data)
        for pair_data in pairs_data:
            GamePair.objects.create(game=game, **pair_data)
        return game

    def update(self, instance, validated_data):
        pairs_data = validated_data.pop('pairs', None)
        instance.title = validated_data.get('title', instance.title)
        instance.save()
        if pairs_data is not None:
            instance.pairs.all().delete()
            for pair_data in pairs_data:
                GamePair.objects.create(game=instance, **pair_data)
        return instance
