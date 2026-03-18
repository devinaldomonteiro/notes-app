from django.conf import settings
from django.db import models


class Note(models.Model):
    class Category(models.TextChoices):
        RANDOM = 'random', 'Random Thoughts'
        PERSONAL = 'personal', 'Personal'
        SCHOOL = 'school', 'School'
        DRAMA = 'drama', 'Drama'

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notes')
    title = models.CharField(max_length=255)
    content = models.TextField(blank=True)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.RANDOM)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return self.title
