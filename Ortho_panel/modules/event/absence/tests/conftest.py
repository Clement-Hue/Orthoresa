from datetime import datetime

import pytest
import pytz

from Ortho_panel.modules.event.absence.factories import AbsenceFactory


@pytest.fixture()
def list_abs(ortho_1, ortho_2):
    return [AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    ), AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=50, tzinfo=pytz.UTC),
        raison='empéchement', ortho=ortho_1
    ), AbsenceFactory(
        debut=datetime(year=2020, month=12,
                       day=10, hour=10, minute=20, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=8, tzinfo=pytz.UTC),
        ortho=ortho_1
    ), AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=9, hour=10, minute=20, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=11, hour=8, tzinfo=pytz.UTC),
        ortho=ortho_1
    ),
        AbsenceFactory(
            debut=datetime(year=2021, month=1,
                           day=20, hour=14, minute=0, tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=20, hour=14, minute=20, tzinfo=pytz.UTC),
            ortho=ortho_1
        ),
        AbsenceFactory(
            debut=datetime(year=2021, month=1,
                           day=2, hour=14, minute=0,
                           tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=2, hour=14, minute=20,
                         tzinfo=pytz.UTC),
            ortho=ortho_2
        )
    ]
