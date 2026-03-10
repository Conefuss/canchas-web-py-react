import asyncio
from fastapi import APIRouter, Depends, HTTPException
from database import db_instance
from sqlalchemy.orm import Session
from domain.model.cancha import Cancha
from api.Models.cancha_fa import CanchaSinID, CanchaConID

router= APIRouter()

@router.get("/canchas")
def getAllCanchas(db: Session = Depends(db_instance.get_db)):
    return db.query(Cancha).all()

@router.get("/cancha/{id}", response_model= CanchaConID)
def getCanchaPorId(id: int, db: Session = Depends(db_instance.get_db)):
    can = db.get(Cancha, id)
    if not can:
        raise HTTPException(400, detail="Cancha no encontrada")    
    return can

try:
    @router.post("/cancha", response_model= CanchaSinID)
    def addCancha(c: CanchaSinID, db: Session = Depends(db_instance.get_db)):
        cancha_db =  Cancha()
        cancha_db.nombre = c.nombre
        cancha_db.techada = c.techada        
        db.add(cancha_db)
        db.commit()
        return cancha_db
except asyncio.CancelledError:
    pass

@router.delete("/cancha/{id}", response_model=CanchaConID)
def delete_cancha(id: int, db: Session = Depends(db_instance.get_db)):
    db_cancha = get_cancha(db, id=id)
    if db_cancha is None:
        raise HTTPException(status_code=404, detail="Cancha no encontrada")
    return delete_cancha(db=db, id=id)

@router.put("/cancha/{id}", response_model=CanchaConID)
def update_cancha( id: int, cancha: CanchaSinID, db: Session = Depends(db_instance.get_db)):
    db_cancha = get_cancha(db, id)
    if db_cancha:
        db_cancha.nombre = cancha.nombre
        db_cancha.techada = cancha.techada
        db.commit()
        db.refresh(db_cancha)
    return db_cancha

def get_cancha(db: Session, id: int):
    return db.query(Cancha).filter(Cancha.id == id).first()

def delete_cancha(db: Session, id: int):
    db_cancha = get_cancha(db, id)
    if db_cancha:
        db.delete(db_cancha)
        db.commit()
    return db_cancha