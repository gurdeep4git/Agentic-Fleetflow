from fastapi import FastAPI
from app import models
from app.core.database import engine
from app.routers.vehicle_router import router as vehicle_router
from app.routers.chat_router import router as chat_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(vehicle_router)
app.include_router(chat_router)