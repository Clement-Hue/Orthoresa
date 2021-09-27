from django_filters import rest_framework as filters

from Ortho_panel.models import Rendez_vous


class RdvFilter(filters.FilterSet):
    debut = filters.DateTimeFilter(field_name="fin", lookup_expr='gte')
    fin = filters.DateTimeFilter(field_name="debut", lookup_expr='lte')

    class Meta:
        model = Rendez_vous
        fields = ["debut", "fin"]

    @property
    def qs(self):
        queryset = super().qs
        ortho = getattr(self.request, 'user', None)
        return queryset.filter(patient__Patient__ortho=ortho)
