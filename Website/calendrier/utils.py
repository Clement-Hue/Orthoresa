def total_secondes(time_object):
    """Get Seconds from time."""
    return int(time_object.hour) * 3600 + int(time_object.minute) * 60 + int(time_object.second) 