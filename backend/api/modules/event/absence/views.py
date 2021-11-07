from api.modules.event.viewsets import EventModelViewSet
from orthoresa.permissions import IsOrtho
from .models import Absence
from .serializers import AbsSerializer
from .services import renew_abs, update_abs, add_abs


class AbsenceViewSet(EventModelViewSet):
    serializer_class = AbsSerializer
    permission_classes = [IsOrtho]

    def get_queryset(self):
        ortho = getattr(self.request, "user", None)
        return Absence.objects.filter(ortho=ortho)

    def perform_renew(self, serializer):
        abs_list = renew_abs(event=serializer.instance,
                             times=serializer.validated_data.get("nb_renew"))
        return AbsSerializer(abs_list, many=True).data

    def perform_update(self, serializer):
        instance = serializer.instance
        validated_data = serializer.validated_data
        update_abs(instance, debut=validated_data.get("debut", instance.debut),
                   fin=validated_data.get("fin", instance.fin),
                   raison=validated_data.get("raison", instance.raison))

    def perform_create(self, serializer):
        serializer.instance = add_abs(ortho=self.request.user,
                                      **serializer.validated_data)
