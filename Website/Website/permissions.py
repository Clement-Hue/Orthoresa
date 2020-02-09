from rest_framework import permissions
from rest_framework.permissions import BasePermission,SAFE_METHODS, IsAuthenticated
from users.models import User,Patient
from Ortho_panel.models import Absence, Rendez_vous

class IoOrtho(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_ortho
    

class IsOrthoPermission(IsAuthenticated):
    """
    Vérifie si l'utilisateur est une orthophoniste et que les patient,absence et rendez-vous
    modifié lui appartient
    """
    def get_permissions(self):
        return super().get_permissions() + [IsOrtho()]

