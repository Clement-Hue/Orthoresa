from rest_framework.permissions import BasePermission, IsAuthenticated


class IsOrtho(BasePermission):
    def has_permission(self, request, view):
        return getattr(request.user, "is_ortho", False)

class IsPatient(BasePermission):
    def has_permission(self, request, view):
        return not getattr(request.user, "is_ortho", False)

class IsOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner(request.user)


class IsOrthoPermission(IsAuthenticated):
    """
    Vérifie si l'utilisateur est une orthophoniste et que les patient,absence et rendez-vous
    modifié lui appartient
    """
    def get_permissions(self):
        return super().get_permissions() + [IsOrtho()]

