import factory

from api.modules.ortho.models import Ortho
from api.modules.parametre.factories import ParametreFactory
from api.modules.user.factories import UserFactory


class OrthoFactory(UserFactory):
    class Meta:
        model = Ortho

    is_ortho = True
    parametre = factory.RelatedFactory(
        ParametreFactory,
        factory_related_name="ortho",
    )
