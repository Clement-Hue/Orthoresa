from app.core.event_bus import event


@event
class EmailChanged:
    email: str
