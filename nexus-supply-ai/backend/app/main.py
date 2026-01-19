from fastapi import FastAPI
from app.modules import intelligence, cognitive, simulation

app = FastAPI(title="NEXUS SUPPLY AI", version="0.1.0")

app.include_router(intelligence.router, prefix="/api/v1/intelligence", tags=["Intelligence"])
app.include_router(cognitive.router, prefix="/api/v1/cognitive", tags=["Cognitive"])
app.include_router(simulation.router, prefix="/api/v1/simulation", tags=["Simulation"])

@app.get("/")
async def root():
    return {"message": "Welcome to NEXUS SUPPLY AI API"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
