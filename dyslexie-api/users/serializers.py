from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from rest_framework.validators import UniqueValidator
from django.db.models import Q
from django.contrib.auth.password_validation import validate_password
from django.db.models import Count as models_Count

User = get_user_model()

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'email'

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        token['email'] = user.email
        token['role'] = user.role
        return token


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        credentials = {
            'email': attrs.get('email'),
            'password': attrs.get('password')
        }

        user = User.objects.filter(email=credentials['email']).first()

        if user and user.check_password(credentials['password']):
           
            refresh = self.get_token(user)
            access_token = str(refresh.access_token)

            
            user_data = {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'role': user.role,
            }

            return {
                'token': access_token,
                'user': user_data
            }

        raise serializers.ValidationError('No active account found with the given credentials')


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id', 'email', 'username', 'password', 'role', 'teacher')
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'required': True, 'validators': [UniqueValidator(queryset=User.objects.all())]},
            'teacher': {'required': False}
        }

    def validate(self, attrs):
        role = attrs.get('role', 'student')
        teacher = attrs.get('teacher', None)
        if role == 'student':
            if not teacher:
                raise serializers.ValidationError({'teacher': 'This field is required when creating a student.'})
            if not User.objects.filter(id=teacher.id, role='teacher').exists():
                raise serializers.ValidationError({'teacher': 'The specified teacher does not exist or is not a teacher.'})
        return attrs

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user

class UserUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'username', 'role', 'teacher')
        read_only_fields = ('id', 'role', 'teacher')

class UserPatchSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = User
        fields = ('id', 'email', 'username', 'role', 'teacher', 'password')
        read_only_fields = ('id', 'role')

    def update(self, instance, validated_data):
        if 'password' in validated_data and validated_data['password']:
            instance.set_password(validated_data['password'])
            validated_data.pop('password')
        return super().update(instance, validated_data)


