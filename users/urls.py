from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView


from .views import  MyTokenObtainPairView, MyTokenVerifyView

urlpatterns = [
    path('jwt/create/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('jwt/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('jwt/verify/', MyTokenVerifyView.as_view(), name='token_verify'),
]
