from datetime import timedelta
from typing import List

from django.db import transaction

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.absence.serializers import AbsSerializer
from users.models import User


@transaction.atomic
def renew_abs( ortho: User, abs: Absence, nb_renew: int ):
    list_abs = []
    for i in range(nb_renew):
        serializer = AbsSerializer(data={
            "debut": abs.debut + timedelta(weeks=i + 1),
            "fin": abs.fin + timedelta(weeks=i + 1),
            "raison": abs.raison, "ortho": ortho.id,
        })
        serializer.is_valid(raise_exception=True)
        serializer.save()
        list_abs.append(serializer.data)
    return list_abs
