from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, Any, Optional

router = APIRouter()

class PredictionRequest(BaseModel):
    product_id: int
    region_id: int
    context_data: Dict[str, Any] = {} # e.g. weather, economic index

class PredictionResponse(BaseModel):
    product_id: int
    region_id: int
    predicted_demand: float
    confidence_score: float
    reasoning: str

@router.post("/predict-demand", response_model=PredictionResponse)
async def predict_demand(request: PredictionRequest):
    """
    Mock AI prediction logic.
    In a real scenario, this would call an LLM or ML model.
    """
    # Simple rule-based mock
    base_demand = 100
    multiplier = 1.0

    if request.context_data.get("season") == "holiday":
        multiplier = 1.5

    predicted = base_demand * multiplier

    return PredictionResponse(
        product_id=request.product_id,
        region_id=request.region_id,
        predicted_demand=predicted,
        confidence_score=0.85,
        reasoning="Based on mock seasonal trends."
    )
