from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import os
import joblib
import numpy as np
import pandas as pd

from database import get_db
from models import DailyData

router = APIRouter(prefix="/analysis", tags=["Analysis"])

# ----- Charger le modèle ML -----
BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "ml", "model.pkl")
model = joblib.load(MODEL_PATH)

FEATURES = [
    "sommeil_h",
    "pas",
    "sport_min",
    "calories",
    "humeur_0_5",
    "stress_0_5",
    "fc_repos"
]

@router.get("/{user_id}")
def analyze_user(user_id: int, db: Session = Depends(get_db)):
    # 🔹 Récupérer jusqu’à 3 derniers jours
    rows = (
        db.query(DailyData)
        .filter(DailyData.user_id == user_id)
        .order_by(DailyData.date.desc())
        .limit(3)
        .all()
    )

    if not rows:
        return {"error": "Aucune donnée disponible"}

    # 🔹 Jour J (dernier enregistrement)
    today = rows[0]
    inputs_today = {f: getattr(today, f) for f in FEATURES}

    # 🔹 Moyenne mobile (1 à 3 jours)
    df = pd.DataFrame(
        [{f: getattr(r, f) for f in FEATURES} for r in rows]
    )

    X_mean = df.mean().values.reshape(1, -1)

    # 🔹 Prédiction ML
    predicted_score = round(float(model.predict(X_mean)[0]), 1)

    # 🔹 Stocker le score ML en base (🔥 POINT CLÉ)
    today.score = predicted_score
    db.commit()

    # 🔹 Catégorisation
    category = (
        "Bon" if predicted_score >= 80
        else "Moyen" if predicted_score >= 65
        else "À améliorer"
    )

    return {
        "score_ml": predicted_score,
        "category": category,
        "inputs_today": inputs_today,     # affichage Analyse
        "inputs_ml": df.mean().to_dict(), # logique ML / recommandations
        "window_days": len(rows)
    }
