from django.urls import path,re_path, include
from rest_framework_simplejwt import views as jwt_views
from .views import (PatientRegistrationView, ListeOrthoView, InitiateResetPasswordView, ResetPasswordView,
    OrthoRegistrationView, MyTokenObtainPairView,MyTokenVerifyView,UserDetailView, UserUpdateView,
    UserChangePasswordView, UserSupprimeView)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)

urlpatterns = [
    path('jwt/create/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('jwt/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jwt/verify/', MyTokenVerifyView.as_view(), name='token_verify'),
    
    path("user/",UserDetailView.as_view(),name="user_detail"),
    path("user/supprime", UserSupprimeView.as_view(),name="user_supprime"),
    path("user/update/",UserUpdateView.as_view(),name="user_update"),
    path("user/change_password/",UserChangePasswordView.as_view(),name="user_changePassword"),
    path("registration/",PatientRegistrationView.as_view(), name="patient_registration"), 
    path("registration/ortho/",OrthoRegistrationView.as_view(), name="ortho_registration"), 

    path("liste_ortho/",ListeOrthoView.as_view(), name="liste_ortho"),
    path("initiate_reset_password/",InitiateResetPasswordView.as_view(), name="initiate_reset_password"),
    path("reset_password/",ResetPasswordView.as_view(), name="reset_password") 
]
