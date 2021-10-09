from rest_framework import permissions, mixins
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.user.serializers import UserSerializer
from Ortho_panel.shared.mixins import UserLookupUpMixin
from Website.permissions import IsOwner
from users.models import User


class UserViewSet(UserLookupUpMixin, GenericViewSet, mixins.UpdateModelMixin,
                  mixins.DestroyModelMixin, mixins.RetrieveModelMixin):
    queryset = User.objects.all()
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    serializer_class = UserSerializer
