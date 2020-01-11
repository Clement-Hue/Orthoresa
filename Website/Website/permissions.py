from rest_framework import permissions


class IsOrtho(permissions.BasePermission):
    """
    Vérifie si l'utilisateur est une orthophoniste
    """

    def has_permission(self, request, view):
        return request.user.is_ortho