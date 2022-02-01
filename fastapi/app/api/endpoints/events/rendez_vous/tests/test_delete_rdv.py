#
#@pytest.mark.django_db
#def test_supprime_rdv(ortho1_client, mocker: MockerFixture, patient1_ortho1,
#                      ortho_1):
#    rdv = RdvFactory(patient=patient1_ortho1, confirme=True)
#    send = mocker.patch.object(RendezVousSupprime, "send")
#    email = mocker.patch.object(RendezVousSupprime, "__init__",
#                                return_value=None)
#    res = ortho1_client.delete(reverse("rdv-detail", args=[rdv.id]), {
#        "raison": "empéchement"
#    })
#    with pytest.raises(RendezVous.DoesNotExist):
#        rdv.refresh_from_db()
#    assert res.status_code == 204
#    send.assert_called_with(to=[patient1_ortho1.email])
#    email.assert_called_with(context={
#        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "empéchement",
#        "date_rdv": rdv.debut,
#    })
#
#
#def test_supprime_rdv_non_confirme(ortho1_client, mocker: MockerFixture,
#                                   ortho_1):
#    rdv = RdvFactory(patient__details__ortho=ortho_1, confirme=False)
#    send = mocker.patch.object(RendezVousSupprime, "send")
#    ortho1_client.delete(reverse("rdv-detail", args=[
#        rdv.id]), {
#                             "raison": "empéchement"
#                         })
#    with pytest.raises(RendezVous.DoesNotExist):
#        rdv.refresh_from_db()
#    send.assert_not_called()
#
