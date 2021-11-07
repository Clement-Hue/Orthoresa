from rest_framework import permissions, mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from api.core.mixins import UserLookupUpMixin
from api.modules.user.models import User
from api.modules.user.serializers import UserSerializer, \
    ChangePasswordSerializer
from api.modules.user.services import update_user, change_password
from orthoresa.permissions import IsOwner


class UserViewSet(UserLookupUpMixin, GenericViewSet, mixins.UpdateModelMixin,
                  mixins.DestroyModelMixin, mixins.RetrieveModelMixin):
    queryset = User.objects.all()
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_serializer_class(self):
        if self.action == "change_password":
            return ChangePasswordSerializer
        return UserSerializer

    @action(detail=True, methods=['post'])
    def change_password(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        change_password(user=request.user, **serializer.validated_data)
        return Response(status=status.HTTP_204_NO_CONTENT)

    def perform_update(self, serializer):
        instance = serializer.instance
        validated_data = serializer.validated_data
        update_user(user=instance,
                    prenom=validated_data.get("prenom", instance.prenom),
                    nom=validated_data.get("nom", instance.nom),
                    email=validated_data.get("email", instance.email),
                    numero_tel=validated_data.get("numero_tel",
                                                  instance.numero_tel))
