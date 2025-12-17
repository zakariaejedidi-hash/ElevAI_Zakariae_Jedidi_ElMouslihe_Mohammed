from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routers import users, data, analysis, recommendations

app = FastAPI(
    title="ElevAI API",
    redirect_slashes=False  
)

# 🔐 CORS (DOIT être avant include_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB
Base.metadata.create_all(bind=engine)

# Routers
app.include_router(users.router)
app.include_router(data.router)
app.include_router(analysis.router)
app.include_router(recommendations.router)

@app.get("/")
def root():
    return {"status": "ElevAI API running"}
