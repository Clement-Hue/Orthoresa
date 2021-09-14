from django.core.exceptions import ObjectDoesNotExist
from django.shortcuts import get_object_or_404
from rest_framework import serializers
from rest_framework import status
from rest_framework.exceptions import NotFound
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from Website.mixins import ApiErrorsMixin
from Website.permissions import IsOrthoPermission
from Website.utils import inline_serializer
from users.models import User, Patient
from .models import Rendez_vous, Absence, ParametreOrtho, HoraireJour
from .querysets import (get_absence, get_rendez_vous)
from .serializers import InputParametreSerializer
from .services import (active_patient, update_patient, ajout_patient, supprime_patient,
                       create_absence, update_absence, supprime_absence, create_rendezVous, update_rendezVous,
                       supprime_rendezVous, update_parametre, renew_rendezVous, renew_absence)


class AbsenceListeView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id", "debut", "fin", "raison"]

    serializer_class = OutputSerializer

    def get(self, request, dateDebut, dateFin):
        queryset = get_absence(ortho=self.request.user,
                               dateDebut=dateDebut, dateFin=dateFin)
        serializer = self.OutputSerializer(queryset, many=True)
        return Response(serializer.data)


class AbsenceDetailView(ApiErrorsMixin, IsOrthoPermission, APIView):
    """
    Non utilisé
    """

    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id", "debut", "fin", "raison"]

    serializer_class = OutputSerializer

    def get_queryset(self):
        return Absence.objects.filter(ortho=self.request.user)

    def get(self, request, abs_id):
        absence = get_object_or_404(self.get_queryset(), pk=abs_id)
        serializer = self.OutputSerializer(absence)
        return Response(serializer.data)


class AbsenceCreateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = create_absence(
            ortho=self.request.user, **serializer.validated_data)
        data = {
            "id": absence.id,
            "debut": absence.debut,
            "fin": absence.fin,
            "raison": absence.raison
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class AbsenceUpdateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    def put(self, request, abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(
            Absence, pk=abs_id, ortho=self.request.user)
        absence = update_absence(
            ortho=self.request.user, absence=absence, **serializer.validated_data)
        data = {
            "id": absence.id,
            "debut": absence.debut,
            "fin": absence.fin,
            "raison": absence.raison
        }
        return Response(data=data, status=status.HTTP_200_OK)


class AbsenceSupprimeView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def delete(self, request, abs_id):
        absence = get_object_or_404(
            Absence, pk=abs_id, ortho=self.request.user)
        supprime_absence(absence=absence)
        return Response(status=status.HTTP_200_OK)


class AbsenceRenewView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nbRenew = serializers.IntegerField(min_value=1, max_value=12)

    def post(self, request, abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(Absence, pk=abs_id)
        listAbs = renew_absence(
            absence=absence, ortho=request.user, **serializer.validated_data)
        data = []
        for abs in listAbs:
            data.append({
                "id": abs.id,
                "debut": abs.debut,
                "fin": abs.fin,
                "raison": abs.raison
            })
        return Response(data=data, status=status.HTTP_200_OK)


class Rendez_vousListeView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class OutputSerializer(serializers.Serializer):
        def to_representation(self, value):
            return {
                "id": value.id, "debut": value.debut, "fin": value.fin, "confirme": value.confirme,
                "commentaire": value.commentaire, "prisPar": value.pris_par,
                "pseudo": value.patient.Patient.pseudo, "patientId": value.patient_id
            }

    serializer_class = OutputSerializer

    def get(self, request, dateDebut, dateFin):
        queryset = get_rendez_vous(
            ortho=self.request.user, dateDebut=dateDebut, dateFin=dateFin)
        serializer = self.OutputSerializer(queryset, many=True)
        return Response(serializer.data)


class Rendez_vousDetailView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    """
    Non utilisé
    """

    class OutputSerializer(serializers.ModelSerializer):
        patient = inline_serializer(many=False, fields={
            "nom": serializers.CharField(),
            "prenom": serializers.CharField(),
        })

        class Meta:
            model = Rendez_vous
            fields = ['id', 'debut', 'fin',
                      'commentaire', "confirme", 'patient']

    serializer_class = OutputSerializer

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related(
            'patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def get(self, request, rdv_id):
        rendez_vous = get_object_or_404(self.get_queryset(), pk=rdv_id)
        serializer = self.OutputSerializer(rendez_vous)
        return Response(serializer.data)


class Rendez_vousCreateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.all(),
                                                     error_messages={
                                                         "required": "Veuillez choisir un patient"
        })
        commentaire = serializers.CharField(allow_blank=True)
        confirme = serializers.BooleanField()

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = create_rendezVous(ortho=self.request.user, pris_par=Rendez_vous.Role.ORTHO,
                                        **serializer.validated_data)
        data = {
            "id": rendez_vous.id,
            "debut": rendez_vous.debut,
            "fin": rendez_vous.fin,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "prisPar": rendez_vous.pris_par,
            "patientId": rendez_vous.patient_id
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class Rendez_vousUpdateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        commentaire = serializers.CharField(allow_blank=True)
        # raison d'un changement d'horaire
        raison = serializers.CharField(allow_blank=True)
        confirme = serializers.BooleanField()

    def put(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous.objects.select_related("patient"), pk=rdv_id,
                                        patient__Patient__ortho=self.request.user)
        rendez_vous = update_rendezVous(
            ortho=self.request.user, rendez_vous=rendez_vous, **serializer.validated_data)
        data = {
            "id": rendez_vous.id,
            "debut": rendez_vous.debut,
            "fin": rendez_vous.fin,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "prisPar": rendez_vous.pris_par,
            "patientId": rendez_vous.patient_id
        }
        return Response(data=data, status=status.HTTP_200_OK)


class Rendez_vousSupprimeView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        raison = serializers.CharField(required=False, allow_blank=True)

    def delete(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        supprime_rendezVous(rdv_id=rdv_id, ortho=request.user,
                            **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


class Rendez_vousRenewView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nbRenew = serializers.IntegerField(min_value=1, max_value=12)

    def post(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous, pk=rdv_id)
        listRdv = renew_rendezVous(
            ortho=request.user, rendez_vous=rendez_vous, **serializer.validated_data)
        data = []
        for rdv in listRdv:
            data.append({
                "id": rdv.id,
                "debut": rdv.debut,
                "fin": rdv.fin,
                "confirme": rdv.confirme,
                "commentaire": rdv.commentaire,
                "pseudo": rdv.patient.Patient.pseudo,
                "prisPar": rdv.pris_par,
                "patientId": rdv.patient_id
            })
        return Response(data=data, status=status.HTTP_200_OK)


class ParametreListView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class HoraireJourSerializer(serializers.ModelSerializer):
            class Meta:
                model = HoraireJour
                fields = ["id", 'jour_on_off', 'debut_jour',
                          'fin_jour', "debut_pause_midi", "fin_pause_midi"]

        lundi = HoraireJourSerializer()
        mardi = HoraireJourSerializer()
        mercredi = HoraireJourSerializer()
        jeudi = HoraireJourSerializer()
        vendredi = HoraireJourSerializer()
        samedi = HoraireJourSerializer()

        class Meta:
            model = ParametreOrtho
            fields = ["nb_semaine_ouverte_rdv",
                      "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"]

    serializer_class = OutputSerializer

    def list(self, request, *args, **kwargs):
        try:
            queryset = ParametreOrtho.objects.select_related("lundi", "mardi", "mercredi", "jeudi", "vendredi",
                                                             "samedi").get(ortho=self.request.user)
        except ObjectDoesNotExist:
            raise NotFound

        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)


class ParametreUpdateView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def put(self, request):
        serializer = InputParametreSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        parametre = get_object_or_404(ParametreOrtho.objects.select_related("lundi").select_related("mardi").
                                      select_related("mercredi").select_related("jeudi").select_related("vendredi").
                                      select_related("samedi"), ortho=self.request.user)
        update_parametre(parametre=parametre, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


class PatientListeView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    """
    Affichage des patient et de leur duré de rendez-vous par défault dans le panel ortho
    """

    class OutputSerializer(serializers.ModelSerializer):
        def to_representation(self, value):
            return {
                "id": value.id, "is_active": value.is_active, "rdv_duration": str(value.Patient.rdv_duration),
                "pseudo": value.Patient.pseudo, "email": value.email, "numeroTel": value.numero_tel
            }

    serializer_class = OutputSerializer

    def get_queryset(self):
        return User.objects.select_related("Patient").filter(Patient__ortho=self.request.user).order_by('Patient__pseudo')


class PatientActiveListeView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    """
    Liste des patient active pour prendre rendez-vous dans l'agenda
    """

    class OutputSerializer(serializers.ModelSerializer):
        id = serializers.IntegerField(source='patient_id')

        class Meta:
            model = Patient
            fields = ["id", "pseudo"]

    serializer_class = OutputSerializer

    def get_queryset(self):
        return Patient.objects.filter(patient__is_active=True, ortho=self.request.user)


class PatientActivationView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def put(self, request, patient_id):
        patient = get_object_or_404(
            User, id=patient_id, Patient__ortho=self.request.user)
        active_patient(ortho=self.request.user, patient=patient)
        return Response(status=status.HTTP_200_OK)


class PatientCreateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        numero_tel = serializers.CharField(required=False, allow_blank=True)
        email = serializers.EmailField()

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = ajout_patient(ortho=request.user, **
                                serializer.validated_data)
        data = {
            "id": patient.id, "is_active": patient.is_active,
            "rdv_duration": str(patient.Patient.rdv_duration), "pseudo": patient.Patient.pseudo
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class PatientSupprimeView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def delete(self, request, patient_id):
        patient = get_object_or_404(
            User, id=patient_id, Patient__ortho=self.request.user)
        supprime_patient(patient=patient)
        return Response(status=status.HTTP_200_OK)


class PatientUpdateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    """
    Permet de changer les infos du patient du model patient
    """

    class InputSerializer(serializers.Serializer):
        rdv_duration = serializers.DurationField(required=False)
        pseudo = serializers.CharField(required=False)

    def put(self, request, patient_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = get_object_or_404(
            Patient, patient=patient_id, ortho=self.request.user)
        update_patient(patient=patient, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)
