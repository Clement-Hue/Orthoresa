from django.urls import path,re_path, include
from rest_framework_simplejwt import views as jwt_views


urlpatterns = [
    path('token/', jwt_views.TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', jwt_views.TokenRefreshView.as_view(), name='token_refresh'),
    path(r'', include('rest_auth.urls')),
    path(r'inscription/', include('rest_auth.registration.urls')),
]
