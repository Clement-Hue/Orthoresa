from rest_framework import status
from rest_framework.decorators import action
from rest_framework.response import Response


class RenewModelMixin:
    @action(detail=True, methods=['post'])
    def renew(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(status=status.HTTP_201_CREATED, data=serializer.data)
