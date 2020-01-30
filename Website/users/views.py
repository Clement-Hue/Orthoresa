from rest_framework import generics,permissions,viewsets,status
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import UserSerializer,OrthoSerializer,UserCreateSerializer
from .models import User,Patient
from Website.permissions import IsOrtho,IsOwnerProfileOrReadOnly
from django.core.mail import send_mail

class PatientView(viewsets.GenericViewSet):
    """
    Liste des patients que l'orthophoniste connecté possède, pour la prise de rendez-vous
    dans l'agenda
    """
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    serializer_class = UserSerializer

    def get_queryset(self):
        queryset = User.objects.filter(is_active=True,Patient__ortho=self.request.user) 
        return queryset

    def list(self,request):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

class OrthoView(viewsets.GenericViewSet):
    """
    Liste des orthophonistes disponilbe pour l'inscription
    """
    permission_classes  = [permissions.AllowAny]
    serializer_class = OrthoSerializer

    def get_queryset(self):
        queryset = User.objects.filter(is_ortho=True)
        return queryset


    def list(self,request):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


class UserRegistration(generics.CreateAPIView):
    """
    Endpoint pour l'inscription des utilistaeurs (Post uniquement)
    """
    permission_classes = [permissions.AllowAny]
    serializer_class = UserCreateSerializer 

    def post(self,request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        Patient.objects.create(patient=user,ortho_id=request.data['ortho'])
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

# A refaire
class PasswordResetView(generics.GenericAPIView):
    serializer_class = UserSerializer 
    permission_classes = (permissions.AllowAny)

    def post(self, request, *args, **kwargs):
        # Create a serializer with request.data
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        serializer.save()
        # Return the success message with OK HTTP status
        return Response(
            {"detail": _("Password reset e-mail has been sent.")},
            status=status.HTTP_200_OK
        )



#class UserProfileListCreateView(generics.ListCreateAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[permissions.IsAuthenticated]
#
#    def perform_create(self, serializer):
#        user=self.request.user
#        serializer.save(user=user)
#
#
#class userProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[IsOwnerProfileOrReadOnly,permissions.IsAuthenticated]