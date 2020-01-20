from django.urls import path,re_path, include


urlpatterns = [
    path(r'', include('rest_auth.urls')),
    path(r'inscription/', include('rest_auth.registration.urls')),
]
