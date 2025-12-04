from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, delete, func
import models, schemas
from typing import List, Type, TypeVar, Optional

ModelType = TypeVar("ModelType", bound=models.Base)
CreateSchemaType = TypeVar("CreateSchemaType", bound=schemas.BaseModel)
UpdateSchemaType = TypeVar("UpdateSchemaType", bound=schemas.BaseModel)

async def get(db: AsyncSession, model: Type[ModelType], id: str) -> Optional[ModelType]:
    result = await db.execute(select(model).filter(model.id == id))
    return result.scalars().first()

async def get_all(db: AsyncSession, model: Type[ModelType], skip: int = 0, limit: int = 100) -> List[ModelType]:
    result = await db.execute(select(model).offset(skip).limit(limit))
    return result.scalars().all()

async def create(db: AsyncSession, model: Type[ModelType], obj_in: CreateSchemaType) -> ModelType:
    obj_data = obj_in.dict(exclude_unset=True)
    db_obj = model(**obj_data)
    db.add(db_obj)
    await db.commit()
    await db.refresh(db_obj)
    return db_obj

async def update_item(db: AsyncSession, model: Type[ModelType], id: str, obj_in: UpdateSchemaType) -> ModelType:
    db_obj = await get(db, model, id)
    if not db_obj:
        return None
    
    obj_data = obj_in.dict(exclude_unset=True)
    for field, value in obj_data.items():
        setattr(db_obj, field, value)
    
    db.add(db_obj)
    await db.commit()
    await db.refresh(db_obj)
    return db_obj

async def delete_item(db: AsyncSession, model: Type[ModelType], id: str) -> bool:
    db_obj = await get(db, model, id)
    if not db_obj:
        return False
    
    await db.delete(db_obj)
    await db.commit()
    return True

# Specific queries
async def get_site_visits(db: AsyncSession, site_id: str = None) -> List[models.SiteVisit]:
    query = select(models.SiteVisit)
    if site_id:
        query = query.filter(models.SiteVisit.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

async def get_dashboard_stats(db: AsyncSession) -> schemas.DashboardStats:
    # This is a simplified version. In a real app, you'd run count queries.
    total_sites = await db.scalar(select(func.count(models.Site.id)))
    active_sites = await db.scalar(select(func.count(models.Site.id)).filter(models.Site.status == 'active'))
    total_visits = await db.scalar(select(func.count(models.SiteVisit.id)))
    upcoming_visits = await db.scalar(select(func.count(models.SiteVisit.id)).filter(models.SiteVisit.status == 'scheduled'))
    open_queries = await db.scalar(select(func.count(models.Query.id)).filter(models.Query.status == 'open'))
    active_alerts = await db.scalar(select(func.count(models.Alert.id)).filter(models.Alert.status == 'active'))
    pending_verifications = await db.scalar(select(func.count(models.DataVerification.id)).filter(models.DataVerification.status == 'pending'))
    open_deviations = await db.scalar(select(func.count(models.ProtocolDeviation.id)).filter(models.ProtocolDeviation.status == 'open'))

    return schemas.DashboardStats(
        totalSites=total_sites or 0,
        activeSites=active_sites or 0,
        totalVisits=total_visits or 0,
        upcomingVisits=upcoming_visits or 0,
        openQueries=open_queries or 0,
        activeAlerts=active_alerts or 0,
        pendingVerifications=pending_verifications or 0,
        openDeviations=open_deviations or 0
    )
