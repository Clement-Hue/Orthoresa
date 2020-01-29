from rest_framework import generics,permissions,viewsets,status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.generics import ListCreateAPIView,RetrieveUpdateDestroyAPIView, GenericAPIView
from .serializers import UserSerializer,OrthoSerializer,UserCreateSerializer
from .models import User,Patient
from Website.permissions import IsOrtho,IsOwnerProfileOrReadOnly
from rest_framework.views import APIView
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


class UserRegistration(APIView):
    """
    Endpoint pour l'inscription des utilistaeurs (Post uniquement)
    """
    permission_classes = [permissions.AllowAny]

    def post(self,request):
        data = request.data 
        userData = {
            'nom':data['nom'],
            'prenom':data['prenom'],
            'email':data['email'],
            'numero_tel':data['numero_tel'],
            'password':data['password'],
        }
        serializer =  UserCreateSerializer(data = userData)
        if serializer.is_valid():
            user = serializer.save()
            Patient.objects.create(patient=user,ortho_id=data['ortho'])
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PasswordResetView(GenericAPIView):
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



#class UserProfileListCreateView(ListCreateAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[permissions.IsAuthenticated]
#
#    def perform_create(self, serializer):
#        user=self.request.user
#        serializer.save(user=user)
#
#
#class userProfileDetailView(RetrieveUpdateDestroyAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[IsOwnerProfileOrReadOnly,permissions.IsAuthenticated]