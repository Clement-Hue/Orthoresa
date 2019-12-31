from django.contrib.auth import REDIRECT_FIELD_NAME
from django.contrib.auth.decorators import user_passes_test

def is_ortho(user):
    return user.is_ortho

def ortho_required(function=None, redirect_field_name=REDIRECT_FIELD_NAME, login_url='home'):
    '''
    Decorator for views that checks that the logged in user is a student,
    redirects to the log-in page if necessary.
    '''
    decorateur = user_passes_test(
        is_ortho,
        login_url=login_url,
        redirect_field_name=redirect_field_name
    )
    if function:
        return decorateur(function)
    return decorateur