import asyncio
import datetime
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from domain.exceptions.newHTTPException import NewException
from database import db_instance
from sqlalchemy.orm import Session
from domain.model.reserva import Reserva
from api.Models.reserva_fa import ReservaSinID, ReservaConID

router= APIRouter()

@router.get("/reservas")
def getAllReservas(db: Session = Depends(db_instance.get_db)):
    reservas = db.query(Reserva).all()  

    if not reservas: 
        raise HTTPException(status_code=404, detail="No se encontraron reservas")    
    return reservas

@router.get("/reserva/{id}", response_model=ReservaConID)
def getReservaPorId(id: int, db: Session = Depends(db_instance.get_db)):
    res = db.query(Reserva).filter(Reserva.id == id).first()
    if not res:
        raise HTTPException(400, detail="Reserva no encontrado")    
    return res

try:
    @router.post("/reserva", response_model=ReservaConID)
    def addReserva(r: ReservaSinID, db: Session = Depends(db_instance.get_db)):
        if not verificar_reserva_post(db, r):
            raise NewException("El horario escogido ya fue reservado para esa cancha")
        reserva_db =  Reserva()        
        reserva_db.cancha_id = r.cancha_id
        reserva_db.fecha = r.fecha
        reserva_db.hora = r.hora
        reserva_db.duracion = r.duracion
        reserva_db.nombre_cliente = r.nombre_cliente
        reserva_db.contacto = r.contacto
        db.add(reserva_db)
        db.commit()
        return reserva_db
except asyncio.CancelledError:
    pass

@router.delete("/reserva/{id}", response_model=ReservaConID)
def deleteReserva(id: int, db: Session = Depends(db_instance.get_db)):
    db_reserva = get_reserva(db, id=id)
    if db_reserva is None:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    return delete_reserva(db=db, id=id)

@router.put("/reserva/{id}", response_model=ReservaConID)
def updateReserva( id: int, reserva: ReservaSinID, db: Session = Depends(db_instance.get_db)):

    db_reserva = get_reserva(db, id=id)

    if db_reserva is None:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    if not verificar_reserva_put(db, reserva, db_reserva):
        raise NewException("El horario escogido ya fue reservado para esa cancha")
    
    db_reserva.cancha_id = reserva.cancha_id
    db_reserva.fecha = reserva.fecha
    db_reserva.hora = reserva.hora
    db_reserva.duracion = reserva.duracion
    db_reserva.nombre_cliente = reserva.nombre_cliente
    db_reserva.contacto = reserva.contacto
    db.commit()
    db.refresh(db_reserva)   
    return db_reserva

def get_reserva(db: Session, id: int):
    return db.query(Reserva).filter(Reserva.id == id).first()


def delete_reserva(db: Session, id: int):
    db_reserva = get_reserva(db, id)
    if db_reserva:
        db.delete(db_reserva)
        db.commit()
    return db_reserva

def verificar_reserva_post(db: Session, reserva: ReservaSinID):
    db_reservas = db.query(Reserva).filter(Reserva.cancha_id == reserva.cancha_id, Reserva.fecha == reserva.fecha).all()
    if db_reservas:
        for r in db_reservas: 
            comienzoReserva = datetime.combine(reserva.fecha, reserva.hora) 
            finReserva = comienzoReserva + timedelta(hours=reserva.duracion) - timedelta(minutes=1) 
            comienzoR = datetime.combine(r.fecha, r.hora) 
            finR = comienzoR + timedelta(hours=r.duracion) - timedelta(minutes=1) 
            if max(comienzoReserva, comienzoR) <= min(finReserva, finR): 
                return False
    return True      

def verificar_reserva_put(db: Session, reserva: ReservaSinID, db_reserva: ReservaSinID):
    db_reservas = db.query(Reserva).filter(Reserva.cancha_id == reserva.cancha_id, Reserva.fecha == reserva.fecha).all()
    if db_reservas:
        for r in db_reservas: 
            comienzoReserva = datetime.combine(reserva.fecha, reserva.hora) 
            finReserva = comienzoReserva + timedelta(hours=reserva.duracion) - timedelta(minutes=1) 
            comienzoR = datetime.combine(r.fecha, r.hora) 
            finR = comienzoR + timedelta(hours=r.duracion) - timedelta(minutes=1) 
            if max(comienzoReserva, comienzoR) <= min(finReserva, finR): 
                return False
    return True 