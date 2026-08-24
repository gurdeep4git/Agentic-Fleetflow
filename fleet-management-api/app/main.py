from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app import models
from app.core.database import engine
from app.routers.vehicle_router import router as vehicle_router
from app.routers.chat_router import router as chat_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(vehicle_router)
app.include_router(chat_router)