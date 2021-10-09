from django.urls import path
from rest_framework_simplejwt.views import (
    TokenRefreshView,
)

from .views import (InitiateResetPasswordView, ResetPasswordView,
                    MyTokenObtainPairView,
                    MyTokenVerifyView, UserDetailView, UserUpdateView,
                    UserChangePasswordView, UserSupprimeView)

urlpatterns = [
    path('jwt/create/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('jwt/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jwt/verify/', MyTokenVerifyView.as_view(), name='token_verify'),

    path("user/", UserDetailView.as_view(), name="user_detail"),
    path("user/supprime", UserSupprimeView.as_view(), name="user_supprime"),
    path("user/update/", UserUpdateView.as_view(), name="user_update"),
    path("user/change_password/", UserChangePasswordView.as_view(), name="user_changePassword"),

    path("initiate_reset_password/", InitiateResetPasswordView.as_view(), name="initiate_reset_password"),
    path("reset_password/", ResetPasswordView.as_view(), name="reset_password")
]
