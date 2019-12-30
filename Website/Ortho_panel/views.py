from django.shortcuts import render, get_object_or_404
from users.models import User
from django.contrib.auth.decorators import login_required, user_passes_test
from django.views.generic import ListView,View
from django.utils.decorators import method_decorator

# Create your views here.

def is_ortho(request):
    return request.ortho


@method_decorator(login_required, name='dispatch')
@method_decorator(user_passes_test(is_ortho,login_url = 'home'), name='dispatch')
class listePatientView(View):
    template_name = 'listePatient.html'

    def get_context(self):
        liste_patient = User.objects.exclude(ortho = True)
        context = {'liste_patients': liste_patient}
        return context

    def get(self,request):
        return render(request,self.template_name,self.get_context())

    def post(self,request):
        if 'active_user' in request.POST :
            user_id = request.POST.get('active_user')
            user = get_object_or_404(User,id=user_id)
            user.is_active = True
            user.save()
        if 'supprime_user' in request.POST :
            user_id = request.POST.get('supprime_user')
            user = get_object_or_404(User,id=user_id)
            user.delete()
        return render(request,self.template_name,self.get_context())


