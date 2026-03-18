from django.urls import path
from .views import SignupView, LoginView, CategoryListView, NoteListCreateView, NoteDetailView

urlpatterns = [
    path('auth/signup/', SignupView.as_view(), name='signup'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('categories/', CategoryListView.as_view(), name='categories'),
    path('notes/', NoteListCreateView.as_view(), name='notes'),
    path('notes/<int:pk>/', NoteDetailView.as_view(), name='note-detail'),
]
