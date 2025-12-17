# ElevAI

Application Web de suivi du bien-être quotidien avec score prédictif basé sur le Machine Learning.

## Fonctionnalités
- Saisie quotidienne des données de bien-être
- Prédiction d’un score global (Machine Learning)
- Dashboard avec graphiques et indicateurs
- Recommandations personnalisées

## Technologies
- Frontend : React
- Backend : FastAPI
- Base de données : SQLite
- Machine Learning : Scikit-learn (Random Forest)

## Lancement
Backend :
```bash
pip install -r requirements.txt
uvicorn app:app --reload

Frontend :
```bash
npm install
npm run dev