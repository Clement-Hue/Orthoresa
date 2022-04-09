from datetime import datetime, timezone
from typing import List

from freezegun import freeze_time
from pytest_mock import MockerFixture

from app.core.email import email_service
from app.modules.events.rendez_vous.handlers import send_reminder_email
from app.core.test_utils import DBTest
from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import  RdvFactory


@freeze_time(datetime(2022,1,1, hour=5, tzinfo=timezone.utc))
def test_send_mail_to_next_day_rdv(db: DBTest, mocker: MockerFixture):
    send = mocker.patch.object(email_service, "send")
    rdv_to_remind: List[RendezVous] = [RdvFactory( period__start=datetime(2022,1,2, hour=10, tzinfo=timezone.utc), confirm=True),
                     RdvFactory( period__start=datetime(2022,1,2, hour=11, tzinfo=timezone.utc), confirm=True),
                     RdvFactory( period__start=datetime(2022,1,2, hour=17, tzinfo=timezone.utc), confirm=True),
                     ]
    others = [
             RdvFactory(period__start=datetime(2022, 1, 2, hour=13, tzinfo=timezone.utc)),
             RdvFactory(period__start=datetime(2022,1,1, hour=11, tzinfo=timezone.utc), confirm=True),
             RdvFactory(period__start=datetime(2022,1,3, hour=8, tzinfo=timezone.utc), confirm=True),
             ]
    send_reminder_email()
    assert send.call_count == 3
    for i in range(3):
        assert send.call_args_list[i].kwargs["to"] == rdv_to_remind[i].patient.email
        assert send.call_args_list[i].kwargs["template"] == "reminder_rdv_email.html"
        assert send.call_args_list[i].kwargs["data"] == {
            "patient": {
                "firstname": rdv_to_remind[i].patient.firstname,
                "lastname": rdv_to_remind[i].patient.lastname
            },
            "doctor": {
                "firstname": rdv_to_remind[i].doctor.firstname,
                "lastname": rdv_to_remind[i].doctor.lastname
            },
            "rdv_start": rdv_to_remind[i].period.start
        }

