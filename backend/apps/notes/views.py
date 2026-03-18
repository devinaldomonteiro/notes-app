from django.contrib.auth.models import User
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .models import Note
from .serializers import SignupSerializer, LoginSerializer, NoteSerializer


class SignupView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = SignupSerializer
    permission_classes = [permissions.AllowAny]


class LoginView(TokenObtainPairView):
    serializer_class = LoginSerializer
    permission_classes = [permissions.AllowAny]


class CategoryListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        return Response([
            {'value': 'random', 'label': 'Random Thoughts', 'color': '#EF9C66'},
            {'value': 'personal', 'label': 'Personal', 'color': '#78ABA8'},
            {'value': 'school', 'label': 'School', 'color': '#FCDC94'},
            {'value': 'drama', 'label': 'Drama', 'color': '#C8CFA0'},
        ])


class NoteListCreateView(generics.ListCreateAPIView):
    serializer_class = NoteSerializer

    def get_queryset(self):
        queryset = Note.objects.filter(user=self.request.user)
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class NoteDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = NoteSerializer

    def get_queryset(self):
        return Note.objects.filter(user=self.request.user)
