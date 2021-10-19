from rest_framework import permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.auth.serializers import ForgetPasswordSerializer, ResetPasswordSerializer
from Ortho_panel.modules.auth.services import forget_password, reset_password


class AuthViewSet(GenericViewSet):
    permission_classes = [permissions.AllowAny]

    def get_serializer_class(self):
        if self.action == "forget_password":
            return ForgetPasswordSerializer
        if self.action == "reset_password":
            return ResetPasswordSerializer
        return ForgetPasswordSerializer

    @action(detail=False, methods=['post'])
    def forget_password(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        forget_password(email=serializer.validated_data.get("email"))
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=False, methods=['post'])
    def reset_password(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reset_password(**serializer.validated_data)
        return Response(status=status.HTTP_204_NO_CONTENT)
