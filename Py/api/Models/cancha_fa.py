from typing import Optional
from pydantic import BaseModel, Field
from sqlalchemy import Null


class CanchaSinID(BaseModel):
    nombre: str = Field(..., min_length=1, description="Nombre de la cancha (obligatorio)")
    techada: bool = Field(..., description="Estado de la cancha (obligatorio)")   

class CanchaConID(CanchaSinID):
    id: int

