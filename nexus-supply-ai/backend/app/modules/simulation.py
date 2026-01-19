from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.models import Scenario
from pydantic import BaseModel, ConfigDict
from typing import Dict, Any, Optional

router = APIRouter()

class ScenarioCreate(BaseModel):
    name: str
    description: str
    parameters: Dict[str, Any]

class ScenarioResponse(BaseModel):
    id: int
    name: str
    results: Optional[Dict[str, Any]]

    model_config = ConfigDict(from_attributes=True)

@router.post("/run-scenario", response_model=ScenarioResponse)
async def run_scenario(scenario: ScenarioCreate, db: AsyncSession = Depends(get_db)):
    """
    Creates a scenario and runs a simulation.
    """
    # Mock simulation execution
    mock_results = {
        "revenue_impact": "+5%",
        "risk_level": "Medium",
        "timeline": "3 months"
    }

    new_scenario = Scenario(
        name=scenario.name,
        description=scenario.description,
        parameters=scenario.parameters,
        results=mock_results
    )

    db.add(new_scenario)
    await db.commit()
    await db.refresh(new_scenario)

    return new_scenario
