from rest_framework import serializers

from users.models import User
from .models import RendezVous
from .services import renew_rdv, add_rdv, update_rdv
from .tasks import  send_rdv_supprime_email
from ...shared.serializers import RenewEventSerializer


class RdvSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    commentaire = serializers.CharField(allow_blank=True)
    patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    confirme = serializers.BooleanField()
    pris_par = serializers.CharField(default=RendezVous.Role.ORTHO)
    pseudo = serializers.SerializerMethodField()


    def get_pseudo(self, rdv):
        return rdv.patient.Patient.pseudo

    def save(self):
        assert self.instance is None, "This serializer doesn't update an existing instance"
        self.instance = add_rdv(**self.validated_data)
        return self.instance


class UpdateRdvSerializer(RdvSerializer):
    raison = serializers.CharField(allow_blank=True, write_only=True)
    patient = serializers.PrimaryKeyRelatedField(read_only=True)


    def save(self):
        assert self.instance is not None, "This serializer only update an existing instance"
        update_rdv(
                   rdv=self.instance,
                   debut=self.validated_data.get("debut", self.instance.debut),
                   fin=self.validated_data.get("fin", self.instance.fin),
                   confirme=self.validated_data.get("confirme", self.instance.confirme),
                   commentaire=self.validated_data.get("commentaire", self.instance.commentaire),
                   raison=self.validated_data.get("raison"))
        return self.instance


class DeleteRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    def save(self, **kwargs):
        """
        L'envoie de mail et la suppression ce font de manière asyncrhone via celery.
        Si une erreur s'est produite durant l'envoie de mail, le rendez-vous ne sera pas
        supprimé
        """
        assert self.instance is not None, "An instance must be provided"
        send_rdv_supprime_email.delay(
            rdv_id=self.instance.id,
            ortho_id=self.validated_data.get("ortho").id,
            raison=self.validated_data.get("raison"))


class RenewRdvSerializer(RenewEventSerializer):
    def renew(self):
        rdv_list = renew_rdv(event=self.instance, times=self.validated_data.get("nb_renew"))
        return RdvSerializer(rdv_list, many=True).data
