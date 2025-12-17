from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import DailyData

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])

@router.get("/{user_id}")
def get_recommendations(user_id: int, db: Session = Depends(get_db)):

    last = (
        db.query(DailyData)
        .filter(DailyData.user_id == user_id)
        .order_by(DailyData.date.desc())
        .first()
    )

    if not last:
        return {"score": None, "recommendations": []}

    recs = []

    # ---- Sommeil ----
    if last.sommeil_h < 6:
        recs.append({
            "label": "Sommeil",
            "value": f"{last.sommeil_h} h",
            "status": "mauvais",
            "message": "Votre durée de sommeil est insuffisante. Essayez de viser au moins 7 heures par nuit."
        })
    elif last.sommeil_h < 7:
        recs.append({
            "label": "Sommeil",
            "value": f"{last.sommeil_h} h",
            "status": "moyen",
            "message": "Votre sommeil est correct mais peut être amélioré pour optimiser la récupération."
        })
    else:
        recs.append({
            "label": "Sommeil",
            "value": f"{last.sommeil_h} h",
            "status": "bon",
            "message": "Excellent temps de sommeil. Continuez ainsi."
        })

    # ---- Activité (pas) ----
    if last.pas < 5000:
        recs.append({
            "label": "Activité quotidienne",
            "value": f"{last.pas} pas",
            "status": "mauvais",
            "message": "Votre niveau d’activité est faible. Essayez d’augmenter vos déplacements quotidiens."
        })
    else:
        recs.append({
            "label": "Activité quotidienne",
            "value": f"{last.pas} pas",
            "status": "bon",
            "message": "Bon niveau d’activité physique."
        })

    # ---- Sport ----
    if last.sport_min < 20:
        recs.append({
            "label": "Sport",
            "value": f"{last.sport_min} min",
            "status": "mauvais",
            "message": "Un peu plus de sport améliorerait votre forme générale."
        })
    else:
        recs.append({
            "label": "Sport",
            "value": f"{last.sport_min} min",
            "status": "bon",
            "message": "Bonne durée d’activité sportive."
        })

    # ---- Calories ----
    if last.calories > 2800:
        recs.append({
            "label": "Calories",
            "value": f"{last.calories} kcal",
            "status": "moyen",
            "message": "Apport calorique élevé. Surveillez l’équilibre nutritionnel."
        })
    else:
        recs.append({
            "label": "Calories",
            "value": f"{last.calories} kcal",
            "status": "bon",
            "message": "Apport calorique cohérent."
        })

    # ---- Humeur ----
    if last.humeur_0_5 <= 2:
        recs.append({
            "label": "Humeur",
            "value": f"{last.humeur_0_5}/5",
            "status": "mauvais",
            "message": "Votre humeur est basse. Prenez du temps pour vous et reposez-vous."
        })
    else:
        recs.append({
            "label": "Humeur",
            "value": f"{last.humeur_0_5}/5",
            "status": "bon",
            "message": "Humeur globalement positive."
        })

    # ---- Stress ----
    if last.stress_0_5 >= 4:
        recs.append({
            "label": "Stress",
            "value": f"{last.stress_0_5}/5",
            "status": "mauvais",
            "message": "Votre niveau de stress est élevé. Pensez à des exercices de relaxation."
        })
    else:
        recs.append({
            "label": "Stress",
            "value": f"{last.stress_0_5}/5",
            "status": "bon",
            "message": "Stress bien géré."
        })

    # ---- Fréquence cardiaque ----
    if last.fc_repos > 80:
        recs.append({
            "label": "Fréquence cardiaque",
            "value": f"{last.fc_repos} bpm",
            "status": "moyen",
            "message": "Fréquence cardiaque un peu élevée au repos."
        })
    else:
        recs.append({
            "label": "Fréquence cardiaque",
            "value": f"{last.fc_repos} bpm",
            "status": "bon",
            "message": "Fréquence cardiaque normale."
        })

    return {
        "score": last.score,
        "recommendations": recs
    }
