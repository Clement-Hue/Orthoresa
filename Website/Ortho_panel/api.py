from calendrier.models import Rendez_vous
from rest_framework import viewsets,permissions
from .serializers import RendezVousSerializer


class RendezVousViewset(viewsets.ModelViewSet):
    queryset = Rendez_vous.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RendezVousSerializer 