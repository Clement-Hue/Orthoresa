import pytest


@pytest.fixture
def param():
    data = {}
    for jour in ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', "samedi"]:
        data[jour] = {
            "jour_on_off": True,
            "debut_jour": "09:00:00",
            "fin_jour": "18:00:00",
            "debut_pause_midi": "12:00:00",
            "fin_pause_midi": "14:00:00",
        }
    return data

