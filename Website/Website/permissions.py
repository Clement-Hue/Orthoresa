from rest_framework import permissions
from rest_framework.permissions import BasePermission,SAFE_METHODS
from users.models import User,Patient
from Ortho_panel.models import Absence



class IsOrthoPermission(BasePermission):
    """
    Vérifie si l'utilisateur est une orthophoniste et que les patient,absence et rendez-vous
    modifié lui appartient
    """
    def has_permission(self, request, view):
        return request.user.is_ortho

    def has_object_permission(self,request,view,obj):
        if isinstance(obj,User):
            return obj.Patient.ortho == request.user 
        elif isinstance(obj,Patient):
            return obj.ortho == request.user
        elif isinstance(obj,Absence):
            return obj.ortho == request.user

