from rest_framework.permissions import BasePermission


class IsOrtho(BasePermission):
    def has_permission(self, request, view):
        return getattr(request.user, "is_ortho", False)


class IsPatient(BasePermission):
    def has_permission(self, request, view):
        return not getattr(request.user, "is_ortho", False)


class IsOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner(request.user)
