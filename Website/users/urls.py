from django.urls import path,re_path, include
from rest_framework_simplejwt import views as jwt_views
from .views import UserProfileListCreateView, userProfileDetailView,UserRegistration


urlpatterns = [
    path('', include('djoser.urls.jwt')),
    path('', include('djoser.urls')),
    path('registration/',UserRegistration.as_view(),name='registration'),
    path("all-profiles/",UserProfileListCreateView.as_view(),name="all-profiles"),
   # retrieves profile details of the currently logged in user
    path("profile/<int:pk>",userProfileDetailView.as_view(),name="profile")
]
