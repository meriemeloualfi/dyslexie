from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('teacher', 'Teacher'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    groups = models.ManyToManyField('auth.Group', related_name='users_user_set', blank=True)
    user_permissions = models.ManyToManyField('auth.Permission', related_name='users_user_set', blank=True)
    email = models.EmailField(unique=True)
    total_progress = models.IntegerField(default=0)
    teacher = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, 
                              related_name='students', limit_choices_to={'role': 'teacher'})

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email
