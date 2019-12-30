from django.shortcuts import render
from users.models import User
from django.contrib.auth.decorators import login_required, user_passes_test

# Create your views here.

def is_ortho(request):
    return request.ortho


@login_required
@user_passes_test(is_ortho,login_url='home')
def listePatient_view(request):
    if request.method == 'POST':
        if 'active_user' in request.POST :
            user_id = request.POST.get('active_user')
            user = User.objects.get(id=user_id)
            user.is_active = True
            user.save()
        if 'supprime_user' in request.POST :
            user_id = request.POST.get('supprime_user')
            user = User.objects.get(id=user_id)
            user.delete()

    liste_patient = User.objects.exclude(ortho = True)
    context = {'liste_patients': liste_patient}
    return render(request,'listePatient.html',context)
