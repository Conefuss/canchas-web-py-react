from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.endpoints.cancha_api import router as cancha_router
from api.endpoints.reserva_api import router as reserva_router

app = FastAPI();
app.include_router(reserva_router)
app.include_router(cancha_router)

origins = [
    "http://localhost",       
    "http://localhost:5173",  
]

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins= ["*"],          
    allow_credentials=True,         
    allow_methods=["*"],            
    allow_headers=["*"],        
)




