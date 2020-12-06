from django.urls import path
from rest_framework_simplejwt.views import (
    TokenRefreshView,
)

from users.controllers.account_gestion import UserDetailView, UserUpdateView, \
    UserChangePasswordView, \
    InitiateResetPasswordView, ResetPasswordView, UserSupprimeView
from users.controllers.authentification import (PatientRegistrationView,
                                                ListeOrthoView,
                                                OrthoRegistrationView,
                                                MyTokenObtainPairView,
                                                MyTokenVerifyView)

urlpatterns = [
    path('jwt/create/', MyTokenObtainPairView.as_view(),
         name='token_obtain_pair'),
    path('jwt/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jwt/verify/', MyTokenVerifyView.as_view(), name='token_verify'),

    path("user/", UserDetailView.as_view(), name="user_detail"),
    path("user/supprime", UserSupprimeView.as_view(), name="user_supprime"),
    path("user/update/", UserUpdateView.as_view(), name="user_update"),
    path("user/change_password/", UserChangePasswordView.as_view(),
         name="user_changePassword"),
    path("registration/", PatientRegistrationView.as_view(),
         name="patient_registration"),
    path("registration/ortho/", OrthoRegistrationView.as_view(),
         name="ortho_registration"),

    path("liste_ortho/", ListeOrthoView.as_view(), name="liste_ortho"),
    path("initiate_reset_password/", InitiateResetPasswordView.as_view(),
         name="initiate_reset_password"),
    path("reset_password/", ResetPasswordView.as_view(), name="reset_password")
]
