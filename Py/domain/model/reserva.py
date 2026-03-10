from database import Base, db_instance
from sqlalchemy.orm import relationship
from sqlalchemy import Column, Date, ForeignKey, Integer, String, Time


class Reserva(Base):
    __tablename__= 'reservas'

    id= Column(Integer, primary_key=True, autoincrement=True)
    cancha_id= Column(Integer, ForeignKey("canchas.id"))
    cancha= relationship("Cancha", back_populates="reserva")
    fecha= Column(Date, nullable=False)
    hora= Column(Time, nullable=False)
    duracion= Column(Integer, nullable=False)
    nombre_cliente= Column(String, nullable=False)
    contacto= Column(String, nullable=False)

db_instance.create_all()