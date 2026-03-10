import datetime
from pydantic import BaseModel, Field


class ReservaSinID(BaseModel):
    cancha_id: int = Field(..., gt=0, description="ID de la cancha (debe ser mayor a 0)")
    fecha: datetime.date = Field(..., description="Fecha de la reserva")
    hora: datetime.time = Field(..., description="Hora de inicio de la reserva")
    duracion: int = Field(..., gt=0, description="Duración de la reserva en horas (debe ser mayor a 0)")
    nombre_cliente: str = Field(..., min_length=1, description="Nombre del cliente (obligatorio)")
    contacto: str = Field(..., min_length=1, description="Información de contacto del cliente (obligatorio)")

class ReservaConID(ReservaSinID):
    id: int

