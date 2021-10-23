import json

import pytest
from datetime import datetime

import pytz
from asgiref.sync import sync_to_async
from freezegun import freeze_time

from Ortho_panel.modules.event.rendez_vous.factories import RdvFactory


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_when_save(ortho_1_socket, ortho_1):
    await sync_to_async( RdvFactory)(patient__details__ortho=ortho_1, confirme=False,
               debut=datetime(2021,10,10, tzinfo=pytz.UTC))
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdvCounter"] == 1
    assert data["counters"]["patientCounter"] == 0
    await ortho_1_socket.disconnect()
