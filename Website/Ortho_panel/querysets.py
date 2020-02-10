from .models import Absence
from users.models import User
from django.db.models import Q


def get_absence(*, ortho: User) -> Absence:
    query = Q(ortho=ortho)
    return Absence.objects.filter(query)
