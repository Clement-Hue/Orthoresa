from socketio.exceptions import ConnectionRefusedError
from app.api.sockets.main import sio
from app.core.exceptions import InvalidToken
from app.core.tokens import token_factory
from app.modules.user.doctor.models import Doctor

@sio.event
def connect(sid, environ, auth):
    if not isinstance(auth, dict):
        auth = {}
    token = auth.get("token")
    if token is None:
        raise ConnectionRefusedError("token is missing")
    try:
        token = token_factory(token)
        user = token.get_user()
        if not isinstance(user,  Doctor):
            raise ConnectionRefusedError("Must be a doctor")
        sio.enter_room(sid, user.id)
    except InvalidToken as e:
        raise ConnectionRefusedError("invalid token") from e
    return True


@sio.event
async def custom(sid , data):
    print("received", data)
    await sio.emit("custom", data=data)
