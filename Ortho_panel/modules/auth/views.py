from axes.decorators import axes_dispatch
from django.utils.decorators import method_decorator
from rest_framework import permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet
from rest_framework_simplejwt.exceptions import TokenError, InvalidToken

from Ortho_panel.core.querysets import get_notifications
from Ortho_panel.modules.auth.serializers import ForgetPasswordSerializer, ResetPasswordSerializer, \
    MyTokenObtainPairSerializer, MyVerifyTokenSerializer
from Ortho_panel.modules.auth.services import forget_password, reset_password
from users.models import User


@method_decorator(axes_dispatch, name='create')
class AuthViewSet(GenericViewSet):
    permission_classes = [permissions.AllowAny]

    def get_serializer_class(self):
        if self.action == "forget_password":
            return ForgetPasswordSerializer
        if self.action == "reset_password":
            return ResetPasswordSerializer
        if self.action == "create":
            return MyTokenObtainPairSerializer
        if self.action == "verify":
            return MyVerifyTokenSerializer
        return ForgetPasswordSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.user
        data = serializer.validated_data
        data["is_ortho"] = user.is_ortho
        if user.is_ortho:
            data['notifications'] = get_notifications(ortho=user)
        return Response(data=data, status=status.HTTP_200_OK)


    @action(detail=False, methods=['post'])
    def verify(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
        except TokenError as e:
            raise InvalidToken(e.args[0])
        user_id = serializer.validated_data.get("user_id")
        data = {
            'notifications': get_notifications(ortho=user_id),
            "refresh": serializer.validated_data.get('refresh'),
            "is_ortho": User.objects.get(pk=user_id).is_ortho
        }
        return Response(data=data, status=status.HTTP_200_OK)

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

