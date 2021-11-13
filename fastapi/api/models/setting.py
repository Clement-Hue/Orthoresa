from datetime import time

from api.models.doctor import Doctor


class Schedule:
    def __init__(self,activate: bool, start: time, end: time, start_break: time, end_break: time):
        self.activate = activate
        self.start = start
        self.end = end
        self.start_break = start_break
        self.end_break = end_break

class Setting:
    def __init__(self, open_week: int, doctor: Doctor, monday: Schedule, tuesday: Schedule, wed: Schedule,
                 thu: Schedule, fri: Schedule, sat: Schedule):
        self.open_week = open_week
        self.monday = monday
        self.tuesday = tuesday
        self.wednesday = wed
        self.thursday = thu
        self.friday = fri
        self.saturday = sat
        self.doctor = doctor



