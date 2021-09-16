from django.urls import path


from Website.utils import AuthenticatedRouter
from .views import ( PatientListeView,
                    PatientActiveListeView,
                    PatientUpdateView, PatientCreateView, PatientActivationView,
                    PatientSupprimeView,
                    AbsenceDetailView, AbsenceListeView, AbsenceCreateView,
                    AbsenceUpdateView, AbsenceSupprimeView,
                    AbsenceRenewView, Rendez_vousListeView,
                    Rendez_vousDetailView, Rendez_vousCreateView,
                    Rendez_vousUpdateView,
                    Rendez_vousSupprimeView, Rendez_vousRenewView,
                    ParametreViewSet)

router = AuthenticatedRouter()
router.register(r'parametre', ParametreViewSet, basename="parametre")
urlpatterns = [
    path("patient/",PatientListeView.as_view(),name="liste_patient"),
    path("patient/active/",PatientActiveListeView.as_view(),name="liste_patient_active"),
    path("patient/create/",PatientCreateView.as_view(),name="create_patient"),
    path("patient/<int:patient_id>/update/",PatientUpdateView.as_view(),name="update_patient"),
    path("patient/<int:patient_id>/activation/",PatientActivationView.as_view(),name="activation_patient"),
    path("patient/<int:patient_id>/supprime/",PatientSupprimeView.as_view(),name="supprime_patient"),

    path("absence/create/",AbsenceCreateView.as_view(),name="create_absence"),
    path("absence/<int:abs_id>/",AbsenceDetailView.as_view(),name="detail_absence"),
    path("absence/<int:abs_id>/renew/",AbsenceRenewView.as_view(),name="renouvel_absence"),
    path("absence/<int:abs_id>/update/",AbsenceUpdateView.as_view(),name="update_absence"),
    path("absence/<int:abs_id>/supprime/",AbsenceSupprimeView.as_view(),name="supprime_absence"),
    path("absence/<str:date_debut>/<str:date_fin>/",AbsenceListeView.as_view(),name="liste_absence"),

    path("rendez_vous/create/",Rendez_vousCreateView.as_view(),name="create_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/",Rendez_vousDetailView.as_view(),name="detail_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/renew/",Rendez_vousRenewView.as_view(),name="renouvel_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/update/",Rendez_vousUpdateView.as_view(),name="update_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/supprime/",Rendez_vousSupprimeView.as_view(),name="supprime_rendez_vous"),
    path("rendez_vous/<str:date_debut>/<str:date_fin>/",Rendez_vousListeView.as_view(),name="liste_rendez_vous"),

]

urlpatterns += router.urls