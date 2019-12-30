from django.shortcuts import render
from users.models import User
from django.contrib.auth.decorators import login_required, user_passes_test

# Create your views here.

def is_ortho(request):
    return request.ortho

@login_required
@user_passes_test(is_ortho,login_url='home')
def listePatient_view(request):
    liste_patient = User.objects.all()
    context = {'liste_patients': liste_patient}
    return render(request,'listePatient.html',context)
