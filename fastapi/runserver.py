import uvicorn


if __name__ == "__main__":
    uvicorn.run("app.api.main:fastapi", log_level="info", reload=True)
    