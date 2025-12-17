import pandas as pd
from sqlalchemy import create_engine
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "elevai.db")

engine = create_engine(f"sqlite:///{DB_PATH}")

query = """
SELECT
    sommeil_h,
    pas,
    sport_min,
    calories,
    humeur_0_5,
    stress_0_5,
    fc_repos,
    score
FROM daily_data
WHERE score IS NOT NULL
"""

df = pd.read_sql(query, engine)

if len(df) < 3:
    raise ValueError("Pas assez de données pour entraîner le modèle")

X = df.drop(columns=["score"])
y = df["score"]

model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

os.makedirs("backend/ml", exist_ok=True)
joblib.dump(model, "backend/ml/model.pkl")

print("✅ Modèle entraîné et sauvegardé")
