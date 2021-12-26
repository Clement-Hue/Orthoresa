from app.core.events import EventBus


@EventBus.event
class EmailChanged:
    value: str
