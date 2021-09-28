from django_filters import rest_framework as filters

from Ortho_panel.modules.rendez_vous.models import Rendez_vous


class RdvFilter(filters.FilterSet):
    debut = filters.DateTimeFilter(field_name="fin", lookup_expr='gte')
    fin = filters.DateTimeFilter(field_name="debut", lookup_expr='lte')

    class Meta:
        model = Rendez_vous
        fields = ["debut", "fin"]