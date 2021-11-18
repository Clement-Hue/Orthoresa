from datetime import time

from app.modules.user.doctor.models import Doctor


class Schedule:
    def __init__(self, activate=True, start=time(9), end=time(17), start_break=time(12), end_break=time(14)):
        self.activate = activate
        self.start = start
        self.end = end
        self.start_break = start_break
        self.end_break = end_break


class Setting:
    def __init__(self, open_week: int,  mon: Schedule, tue:Schedule, wed:Schedule,
                 thu: Schedule, fri: Schedule, sat: Schedule, doctor: Doctor = None):
        self.open_week = open_week
        self.monday = mon
        self.tuesday = tue
        self.wednesday = wed
        self.thursday = thu
        self.friday = fri
        self.saturday = sat
        self.doctor = doctor
