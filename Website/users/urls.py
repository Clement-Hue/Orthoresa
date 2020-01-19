from django.urls import path,re_path, include
from .views import CustomLoginView 


urlpatterns = [
    path(r'login/',CustomLoginView.as_view(),name='login_view'),
    path(r'', include('rest_auth.urls')),
    path(r'inscription/', include('rest_auth.registration.urls')),
]
