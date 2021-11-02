from django_filters import rest_framework as filters


class EventFilter(filters.FilterSet):
    debut = filters.DateTimeFilter(field_name="fin", lookup_expr='gte')
    fin = filters.DateTimeFilter(field_name="debut", lookup_expr='lte')
