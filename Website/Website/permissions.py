from rest_framework import permissions
from rest_framework.permissions import BasePermission,SAFE_METHODS



class IsOrtho(permissions.BasePermission):
    """
    Vérifie si l'utilisateur est une orthophoniste
    """

    def has_permission(self, request, view):
        return request.user.is_ortho


class IsOwnerProfileOrReadOnly(BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        return obj==request.user

