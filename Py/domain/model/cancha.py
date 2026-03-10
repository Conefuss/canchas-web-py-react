from sqlalchemy import Boolean, Column, Integer, String
from sqlalchemy.orm import relationship
from database import Base, db_instance


class Cancha(Base):
    __tablename__ = 'canchas'

    id= Column(Integer, primary_key=True, autoincrement=True)
    nombre= Column(String, nullable=False)
    techada= Column(Boolean, nullable=False)
    reserva= relationship("Reserva", back_populates="cancha")

    # def __init__(self, nombre, techada):
    #    self.nombre= nombre
    #   self.techada= techada

db_instance.create_all()