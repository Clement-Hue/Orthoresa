from .event import Event


class Absence(Event):
    def __init__(self, id, start, end, reason, doctor: 'Doctor'):
        self.id = id
        self.start = start
        self.end = end
        self.reason = reason
        self.doctor = doctor