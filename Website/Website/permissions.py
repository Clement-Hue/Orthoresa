from rest_framework import permissions
from rest_framework.permissions import BasePermission,SAFE_METHODS
from users.models import User,Patient
from Ortho_panel.models import Absence, Rendez_vous



class IsOrthoPermission(BasePermission):
    """
    Vérifie si l'utilisateur est une orthophoniste et que les patient,absence et rendez-vous
    modifié lui appartient
    """
    def has_permission(self, request, view):
        return request.user.is_ortho

