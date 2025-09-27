from django.db import migrations, models
import django.db.models.deletion

def create_progress_types(apps, schema_editor):
    ProgressType = apps.get_model('core', 'ProgressType')
    Progress = apps.get_model('core', 'Progress')
    User = apps.get_model('users', 'User')
    
    # Create progress types
    reading_type = ProgressType.objects.create(type='reading', points=1)
    spelling_type = ProgressType.objects.create(type='spelling', points=5)
    word_game_type = ProgressType.objects.create(type='word-game', points=10)
    
    # Update existing progress records
    for progress in Progress.objects.all():
        if progress.game:
            progress.progress_type = word_game_type
        elif progress.story:
            progress.progress_type = reading_type
        elif progress.word:
            progress.progress_type = spelling_type
        progress.save()
        
        # Update user's total progress
        if progress.progress_type:
            student = progress.student
            student.total_progress += progress.progress_type.points
            student.save()

def remove_progress_types(apps, schema_editor):
    ProgressType = apps.get_model('core', 'ProgressType')
    ProgressType.objects.all().delete()

class Migration(migrations.Migration):
    dependencies = [
        ('core', '0001_initial'),
        ('users', '0002_add_total_progress'),
    ]

    operations = [
        # Create ProgressType model
        migrations.CreateModel(
            name='ProgressType',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('type', models.CharField(choices=[('reading', 'Reading'), ('game', 'Game'), ('spelling', 'Spelling')], max_length=10, unique=True)),
                ('points', models.IntegerField()),
            ],
        ),
        # Add progress_type field to Progress model
        migrations.AddField(
            model_name='progress',
            name='progress_type',
            field=models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.CASCADE, to='core.progresstype'),
        ),
        # Remove old progress_percentage field
        migrations.RemoveField(
            model_name='progress',
            name='progress_percentage',
        ),
        # Populate data
        migrations.RunPython(create_progress_types, remove_progress_types),
    ] 