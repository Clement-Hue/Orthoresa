from django.urls import path,re_path, include
from rest_framework_simplejwt import views as jwt_views
from .views import  UserRegistration
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)


urlpatterns = [
    path('jwt/create/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('jwt/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jwt/verify/', TokenVerifyView.as_view(), name='token_verify'),
    path('registration/',UserRegistration.as_view(),name='registration'),
#    path("all-profiles/",UserProfileListCreateView.as_view(),name="all-profiles"),
#   # retrieves profile details of the currently logged in user
#    path("profile/<int:pk>",userProfileDetailView.as_view(),name="profile")
]
