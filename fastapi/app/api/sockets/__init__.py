from app.api.main import fastapi

@fastapi.sio.event
async def connect(sid, environ, auth):
    print("connect to socket ", sid)

@fastapi.sio.event
async def custom(sid , data):
    print("received", data)
    await fastapi.sio.emit("custom", data="test")
