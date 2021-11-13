

class RendezVous:
    def __init__(self, id, start, end, comment, confirm, take_by, patient: 'Patient', ortho: 'Ortho'):
        self.id = id
        self.start = start
        self.end = end
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient
        self.ortho = ortho