from __future__ import annotations

from typing import  TYPE_CHECKING
if TYPE_CHECKING:
    from app.modules.user.models import User


class Mail:
    def __init__(self, subject: str, message:str, sender: User=None, receiver: User=None):
        self.subject = subject
        self.message = message
        self.sender = sender
        self.receiver = receiver
