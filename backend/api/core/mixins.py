from rest_framework import status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response


class RegistrationMixin:
    def perform_registration(self, serializer):
        serializer.save()

    @action(detail=False, methods=["post"],
            permission_classes=[permissions.AllowAny])
    def registration(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_registration(serializer)
        return Response(data=serializer.data, status=status.HTTP_201_CREATED)


class UserLookupUpMixin:
    def get_object(self):
        if self.kwargs.get('pk', None) == 'me':
            self.kwargs['pk'] = self.request.user.pk
        return super().get_object()
