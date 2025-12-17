from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from database import get_db
from models import DailyData

router = APIRouter(prefix="/data", tags=["Data"])


# -----------------------------
# Pydantic Schemas (API)
# -----------------------------
class DailyDataCreate(BaseModel):
    user_id: int
    date: str  # YYYY-MM-DD
    sommeil_h: float
    pas: int
    sport_min: int
    calories: int
    humeur_0_5: int
    stress_0_5: int
    fc_repos: int


class DashboardResponse(BaseModel):
    score: float
    stress_0_5: int
    sommeil_h: float
    pas: int
    sport_min: int

    class Config:
        orm_mode = True


# -----------------------------
# Score calculation
# -----------------------------
def compute_score(d: DailyDataCreate):
    sommeil = min(d.sommeil_h / 8, 1)
    pas = min(d.pas / 10000, 1)
    sport = min(d.sport_min / 60, 1)
    humeur = d.humeur_0_5 / 5
    stress = 1 - (d.stress_0_5 / 5)

    score = (
        0.25 * sommeil +
        0.20 * pas +
        0.20 * sport +
        0.20 * humeur +
        0.15 * stress
    ) * 100

    return round(score, 1)


# -----------------------------
# Routes
# -----------------------------
@router.post("/", response_model=dict)
def add_data(entry: DailyDataCreate, db: Session = Depends(get_db)):
    score = compute_score(entry)

    db_entry = DailyData(
        user_id=entry.user_id,
        date=datetime.strptime(entry.date, "%Y-%m-%d").date(),  # ✅ FIX IMPORTANT
        sommeil_h=entry.sommeil_h,
        pas=entry.pas,
        sport_min=entry.sport_min,
        calories=entry.calories,
        humeur_0_5=entry.humeur_0_5,
        stress_0_5=entry.stress_0_5,
        fc_repos=entry.fc_repos,
        score=score
    )

    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)

    return {
        "message": "saved",
        "score": score
    }


@router.get("/dashboard/{user_id}", response_model=DashboardResponse)
def get_dashboard(user_id: int, db: Session = Depends(get_db)):
    last = (
        db.query(DailyData)
        .filter(DailyData.user_id == user_id)
        .order_by(DailyData.date.desc())
        .first()
    )

    if not last:
        return DashboardResponse(
            score=0,
            stress_0_5=0,
            sommeil_h=0,
            pas=0,
            sport_min=0
        )

    return last
@router.get("/history/{user_id}")
def history(user_id: int, db: Session = Depends(get_db)):
    return (
        db.query(DailyData)
        .filter(DailyData.user_id == user_id)
        .order_by(DailyData.date.desc())
        .all()
    )
@router.get("/history/{user_id}")
def get_score_history(user_id: int, db: Session = Depends(get_db)):
    rows = (
        db.query(DailyData.date, DailyData.score)
        .filter(DailyData.user_id == user_id)
        .filter(DailyData.score.isnot(None))
        .order_by(DailyData.date.asc())
        .all()
    )

    return [
        {
            "date": r.date.strftime("%Y-%m-%d"),
            "score": r.score
        }
        for r in rows
    ]
