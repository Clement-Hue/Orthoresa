from datetime import datetime

import pytest
import pytz

from Ortho_panel.modules.rendez_vous.factories import RdvFactory
from Ortho_panel.modules.rendez_vous.models import RendezVous
from users.factories import PatientFactory


@pytest.fixture()
def list_rdv(patient1_ortho1, ortho_2):
    return [RdvFactory(debut=datetime(year=2021, month=1,
                                      day=1, hour=10, minute=0,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=1, hour=10, minute=20, tzinfo=pytz.UTC),
                       patient=patient1_ortho1,
                       pris_par=RendezVous.Role.PATIENT,
                       ),
            RdvFactory(debut=datetime(year=2021, month=1,
                                      day=1, hour=10, minute=20,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=1, hour=10, minute=50, tzinfo=pytz.UTC),
                       commentaire="un commentaire", patient=patient1_ortho1,
                       confirme=True
                       ),
            RdvFactory(
                debut=datetime(year=2021, month=1,
                               day=20, hour=14, minute=0, tzinfo=pytz.UTC),
                fin=datetime(year=2021, month=1,
                             day=20, hour=14, minute=20, tzinfo=pytz.UTC),
                patient=patient1_ortho1,
            ),
            RdvFactory(debut=datetime(year=2021, month=1,
                                      day=2, hour=14, minute=0,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=2, hour=14, minute=20,
                                    tzinfo=pytz.UTC),
                       patient=PatientFactory(details__ortho=ortho_2)
                       )
            ]