from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import User
import hashlib

router = APIRouter(prefix="/users", tags=["Users"])


# -----------------------------
# Schemas
# -----------------------------
class UserRegister(BaseModel):
    email: str
    password: str
    age: int
    sexe: str
    taille: int
    poids: int


class UserLogin(BaseModel):
    email: str
    password: str


# -----------------------------
# Utils
# -----------------------------
def hash_password(password: str):
    return hashlib.sha256(password.encode()).hexdigest()


# -----------------------------
# Routes
# -----------------------------
@router.post("/register")
def register(user: UserRegister, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email déjà utilisé")

    new_user = User(
        email=user.email,
        password=hash_password(user.password),
        age=user.age,
        sexe=user.sexe,
        taille=user.taille,
        poids=user.poids
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"id": new_user.id, "email": new_user.email}


@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user or db_user.password != hash_password(user.password):
        raise HTTPException(status_code=401, detail="Identifiants incorrects")

    return {"id": db_user.id, "email": db_user.email}
