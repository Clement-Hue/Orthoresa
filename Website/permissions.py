from rest_framework.permissions import BasePermission, IsAuthenticated


class IsOrtho(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_ortho if hasattr(request.user,
                                                "is_ortho") else False


class IsOrthoPermission(IsAuthenticated):
    """
    Vérifie si l'utilisateur est une orthophoniste et que les patient,absence et rendez-vous
    modifié lui appartient
    """

    def get_permissions(self):
        return super().get_permissions() + [IsOrtho()]
