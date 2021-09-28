from datetime import timedelta

from django.db import transaction
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import Rendez_vous
from Ortho_panel.querysets import overlapping
from .tasks import send_rdv_email, send_rdv_change_email
from Website.utils import DynamicFieldsModelSerializer


class RdvSerializer(DynamicFieldsModelSerializer):
    pseudo = serializers.SerializerMethodField()
    class Meta:
        model = Rendez_vous
        fields = ["debut", "fin", "id", "commentaire", "patient","pris_par",
                  "confirme", "pseudo"]

    def get_pseudo(self, rdv):
        return rdv.patient.Patient.pseudo

    def create(self, validated_data):
        rdv = super().create(validated_data)
        if validated_data.get("confirme") is True:
            send_rdv_email.delay(rdv.id)
        return rdv

    def validate(self, data):
        ortho = self.context.get("request").user
        confirme = data.get("confirme")
        debut = data.get("debut")
        fin = data.get("fin")
        if getattr(self.instance, "confirme", False) is True and confirme is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous')
        if overlapping(Absence, debut, fin, ortho):
            raise ValidationError(
                {'date': 'Une absence est déjà présente à cette heure'})
        if overlapping(Rendez_vous, debut, fin, ortho, self.instance):
            raise ValidationError(
                {'date': 'Un rendez-vous est déjà présent à cette heure'})
        if data["debut"] >= data["fin"]:
            raise ValidationError("La date de fin ne peut être avant la date de début")
        return data


class UpdateRdvSerializer(RdvSerializer):
    raison = serializers.CharField(allow_blank=True, write_only=True)
    class Meta(RdvSerializer.Meta):
        fields = RdvSerializer.Meta.fields + ["raison"]
        read_only_fields = ['patient']

    def update(self, instance, validated_data):
        raison = validated_data.get("raison")
        date_ancien_rdv = instance.debut
        was_confirmed = instance.confirme
        super().update(instance, validated_data)
        send_rdv_change_email.delay(rdv_id=instance.id, was_confirmed=was_confirmed,
                                    date_ancien_rdv=date_ancien_rdv, raison=raison)
        return instance


class DeleteRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)


class RenewRdvSerializer(serializers.Serializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)

    @transaction.atomic
    def update(self, rdv, validated_data):
        list_rdv = []
        ortho = self.context.get("request").user
        nb_renew = validated_data.get("nb_renew")
        for i in range(nb_renew):
            serializer = RdvSerializer(data={
                "debut": rdv.debut + timedelta(weeks=i + 1),
                "fin": rdv.fin + timedelta(weeks=i + 1),
                "commentaire": '', "confirme": False, "patient": rdv.patient.id,
                "ortho": ortho.id, "pris_par": Rendez_vous.Role.ORTHO
            }, context=self.context)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            list_rdv.append(serializer.data)
        return list_rdv