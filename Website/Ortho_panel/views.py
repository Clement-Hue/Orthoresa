from django.shortcuts import render, get_object_or_404
from users.models import User
from django.contrib.auth.decorators import login_required, user_passes_test
from django.views.generic import ListView,TemplateView
from django.utils.decorators import method_decorator
from Website.permission_decorateur import ortho_required
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt, csrf_protect
from calendrier.models import Rendez_vous 

# Create your views here.


@method_decorator([login_required, ortho_required], name='dispatch')
class listePatientView(TemplateView):
    template_name = 'listePatient.html'

    def get_context_data(self):
        liste_patient = User.objects.exclude(is_ortho = True)
        context = {'liste_patients': liste_patient}
        return context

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
        return render(request,self.template_name,self.get_context_data())



@login_required
@ortho_required
def agenda_view(request):
    template_name=  'agenda.html'
    return render(request,template_name,{})

@csrf_exempt
def ajout_rendezVous(request):
    post = request.POST
    user = User.objects.get(id=1)
    print(request.POST)
    rendez_vous = Rendez_vous(debut=post['CalendarStartTime'],fin =post['CalendarEndTime'] ,patient=user )
    rendez_vous.save()
    data ={
        'isSucces': True,
        "Message": 'ajout réussi',
    }
    return JsonResponse(data)
