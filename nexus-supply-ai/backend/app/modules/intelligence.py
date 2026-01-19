from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.models import Region
from pydantic import BaseModel, ConfigDict
from typing import List, Dict, Any

router = APIRouter()

class RegionCreate(BaseModel):
    name: str
    country: str
    meta_data: Dict[str, Any] = {}

class RegionResponse(BaseModel):
    id: int
    name: str
    country: str
    meta_data: Dict[str, Any]

    model_config = ConfigDict(from_attributes=True)

@router.post("/regions/", response_model=RegionResponse)
async def create_region(region: RegionCreate, db: AsyncSession = Depends(get_db)):
    new_region = Region(name=region.name, country=region.country, meta_data=region.meta_data)
    db.add(new_region)
    await db.commit()
    await db.refresh(new_region)
    return new_region

@router.get("/regions/", response_model=List[RegionResponse])
async def list_regions(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Region).offset(skip).limit(limit))
    return result.scalars().all()
