from django.db import transaction


def renew_event(func):
    @transaction.atomic()
    def wrapper(event, times):
        data = []
        for i in range(times):
            data.append(func(event=event, time=i))
        return data

    return wrapper
