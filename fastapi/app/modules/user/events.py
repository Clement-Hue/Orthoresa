from app.core.events import event


@event
class EmailChanged:
    value: str