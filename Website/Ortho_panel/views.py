from django.shortcuts import render, get_object_or_404
from django.contrib.auth.decorators import login_required, user_passes_test
from django.views.generic import ListView,TemplateView
from django.utils.decorators import method_decorator
from rest_framework import generics,permissions
from Website.permission_decorateur import ortho_required
from calendrier.models import Rendez_vous 
from users.models import User
from .models import Plage_horaire
from .serializers import Plage_horaireSerializer
from django.views.decorators.csrf import csrf_exempt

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

class AgendaView(generics.ListCreateAPIView):
    queryset = Plage_horaire.objects.all()
    serializer_class = Plage_horaireSerializer
    permission_classes  = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        print(self.request.data)
        serializer.save(ortho=self.request.user)



