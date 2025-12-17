from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)

    age = Column(Integer)
    sexe = Column(String)
    taille = Column(Integer)
    poids = Column(Integer)


class DailyData(Base):
    __tablename__ = "daily_data"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    date = Column(Date, nullable=False)

    sommeil_h = Column(Float)
    pas = Column(Integer)
    sport_min = Column(Integer)
    calories = Column(Integer)

    humeur_0_5 = Column(Integer)
    stress_0_5 = Column(Integer)

    fc_repos = Column(Integer)

    score = Column(Float)
