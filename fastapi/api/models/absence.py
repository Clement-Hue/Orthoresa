

class Absence:
    def __init__(self, id, start, end, reason, ortho: 'Ortho'):
        self.id = id
        self.start = start
        self.end = end
        self.reason = reason
        self.ortho = ortho