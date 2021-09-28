from Ortho_panel.modules.absence.models import Absence
from Website.utils import DynamicFieldsModelSerializer

class AbsSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = Absence
        fields = ["debut", "fin", "raison", "id"]