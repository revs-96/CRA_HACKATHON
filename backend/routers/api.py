from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import json
from database import get_db
import models, schemas, crud
from websockets_manager import manager

router = APIRouter()

@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo or process if needed
            await manager.broadcast(f"Message text was: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# --- PROFILES ---
@router.get("/profiles", response_model=List[schemas.Profile])
async def read_profiles(db: AsyncSession = Depends(get_db)):
    return await crud.get_all(db, models.Profile)

@router.get("/profiles/{profile_id}", response_model=schemas.Profile)
async def read_profile(profile_id: str, db: AsyncSession = Depends(get_db)):
    profile = await crud.get(db, models.Profile, profile_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@router.put("/profiles/{profile_id}", response_model=schemas.Profile)
async def update_profile(profile_id: str, profile: schemas.ProfileCreate, db: AsyncSession = Depends(get_db)):
    updated_profile = await crud.update_item(db, models.Profile, profile_id, profile)
    if not updated_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return updated_profile

# --- SITES ---
@router.get("/sites", response_model=List[schemas.Site])
async def read_sites(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    return await crud.get_all(db, models.Site, skip=skip, limit=limit)

@router.post("/sites", response_model=schemas.Site)
async def create_site(site: schemas.SiteCreate, db: AsyncSession = Depends(get_db)):
    new_site = await crud.create(db, models.Site, site)
    await manager.broadcast(json.dumps({"type": "SITE_CREATED", "data": {"id": new_site.id}}))
    return new_site

@router.put("/sites/{site_id}", response_model=schemas.Site)
async def update_site(site_id: str, site: schemas.SiteCreate, db: AsyncSession = Depends(get_db)):
    updated_site = await crud.update_item(db, models.Site, site_id, site)
    if not updated_site:
        raise HTTPException(status_code=404, detail="Site not found")
    await manager.broadcast(json.dumps({"type": "SITE_UPDATED", "data": {"id": updated_site.id}}))
    return updated_site

@router.delete("/sites/{site_id}")
async def delete_site(site_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.Site, site_id)
    if not success:
        raise HTTPException(status_code=404, detail="Site not found")
    await manager.broadcast(json.dumps({"type": "SITE_DELETED", "data": {"id": site_id}}))
    return {"ok": True}

# --- VISITS ---
@router.get("/site-visits", response_model=List[schemas.SiteVisit])
async def read_site_visits(site_id: str = None, db: AsyncSession = Depends(get_db)):
    return await crud.get_site_visits(db, site_id)

@router.post("/site-visits", response_model=schemas.SiteVisit)
async def create_site_visit(visit: schemas.SiteVisitCreate, db: AsyncSession = Depends(get_db)):
    new_visit = await crud.create(db, models.SiteVisit, visit)
    await manager.broadcast(json.dumps({"type": "VISIT_CREATED", "data": {"id": new_visit.id}}))
    return new_visit

@router.put("/site-visits/{visit_id}", response_model=schemas.SiteVisit)
async def update_site_visit(visit_id: str, visit: schemas.SiteVisitCreate, db: AsyncSession = Depends(get_db)):
    updated_visit = await crud.update_item(db, models.SiteVisit, visit_id, visit)
    if not updated_visit:
        raise HTTPException(status_code=404, detail="Visit not found")
    await manager.broadcast(json.dumps({"type": "VISIT_UPDATED", "data": {"id": updated_visit.id}}))
    return updated_visit

@router.delete("/site-visits/{visit_id}")
async def delete_site_visit(visit_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.SiteVisit, visit_id)
    if not success:
        raise HTTPException(status_code=404, detail="Visit not found")
    await manager.broadcast(json.dumps({"type": "VISIT_DELETED", "data": {"id": visit_id}}))
    return {"ok": True}

# --- ACTION ITEMS ---
@router.get("/action-items", response_model=List[schemas.ActionItem])
async def read_action_items(site_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.ActionItem)
    if site_id:
        query = query.filter(models.ActionItem.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/action-items", response_model=schemas.ActionItem)
async def create_action_item(item: schemas.ActionItemCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.ActionItem, item)
    await manager.broadcast(json.dumps({"type": "ACTION_ITEM_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/action-items/{item_id}", response_model=schemas.ActionItem)
async def update_action_item(item_id: str, item: schemas.ActionItemCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.ActionItem, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "ACTION_ITEM_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/action-items/{item_id}")
async def delete_action_item(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.ActionItem, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "ACTION_ITEM_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- DATA VERIFICATIONS ---
@router.get("/data-verifications", response_model=List[schemas.DataVerification])
async def read_data_verifications(site_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.DataVerification)
    if site_id:
        query = query.filter(models.DataVerification.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/data-verifications", response_model=schemas.DataVerification)
async def create_data_verification(item: schemas.DataVerificationCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.DataVerification, item)
    await manager.broadcast(json.dumps({"type": "VERIFICATION_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/data-verifications/{item_id}", response_model=schemas.DataVerification)
async def update_data_verification(item_id: str, item: schemas.DataVerificationCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.DataVerification, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "VERIFICATION_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/data-verifications/{item_id}")
async def delete_data_verification(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.DataVerification, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "VERIFICATION_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- QUERIES ---
@router.get("/queries", response_model=List[schemas.Query])
async def read_queries(site_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.Query)
    if site_id:
        query = query.filter(models.Query.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/queries", response_model=schemas.Query)
async def create_query(item: schemas.QueryCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.Query, item)
    await manager.broadcast(json.dumps({"type": "QUERY_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/queries/{item_id}", response_model=schemas.Query)
async def update_query(item_id: str, item: schemas.QueryCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.Query, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "QUERY_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/queries/{item_id}")
async def delete_query(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.Query, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "QUERY_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- ALERTS ---
@router.get("/alerts", response_model=List[schemas.Alert])
async def read_alerts(active_only: bool = False, db: AsyncSession = Depends(get_db)):
    query = select(models.Alert)
    if active_only:
        query = query.filter(models.Alert.status == "active")
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/alerts", response_model=schemas.Alert)
async def create_alert(item: schemas.AlertCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.Alert, item)
    await manager.broadcast(json.dumps({"type": "ALERT_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/alerts/{item_id}", response_model=schemas.Alert)
async def update_alert(item_id: str, item: schemas.AlertCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.Alert, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "ALERT_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/alerts/{item_id}")
async def delete_alert(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.Alert, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "ALERT_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- DOCUMENTS ---
@router.get("/documents", response_model=List[schemas.Document])
async def read_documents(site_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.Document)
    if site_id:
        query = query.filter(models.Document.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/documents", response_model=schemas.Document)
async def create_document(item: schemas.DocumentCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.Document, item)
    await manager.broadcast(json.dumps({"type": "DOCUMENT_CREATED", "data": {"id": new_item.id}}))
    return new_item

from fastapi import UploadFile, File
import shutil

@router.post("/documents/upload")
async def upload_file(file: UploadFile = File(...), site_id: str = None):
    file_location = f"uploads/{file.filename}"
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)
    
    return {"path": file_location, "url": f"http://localhost:8000/static/{file.filename}"}

@router.put("/documents/{item_id}", response_model=schemas.Document)
async def update_document(item_id: str, item: schemas.DocumentCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.Document, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "DOCUMENT_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/documents/{item_id}")
async def delete_document(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.Document, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "DOCUMENT_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- PROTOCOL DEVIATIONS ---
@router.get("/protocol-deviations", response_model=List[schemas.ProtocolDeviation])
async def read_protocol_deviations(site_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.ProtocolDeviation)
    if site_id:
        query = query.filter(models.ProtocolDeviation.site_id == site_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/protocol-deviations", response_model=schemas.ProtocolDeviation)
async def create_protocol_deviation(item: schemas.ProtocolDeviationCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.ProtocolDeviation, item)
    await manager.broadcast(json.dumps({"type": "DEVIATION_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/protocol-deviations/{item_id}", response_model=schemas.ProtocolDeviation)
async def update_protocol_deviation(item_id: str, item: schemas.ProtocolDeviationCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.ProtocolDeviation, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "DEVIATION_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/protocol-deviations/{item_id}")
async def delete_protocol_deviation(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.ProtocolDeviation, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "DEVIATION_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- COMMUNICATIONS ---
@router.get("/communications", response_model=List[schemas.Communication])
async def read_communications(user_id: str = None, db: AsyncSession = Depends(get_db)):
    query = select(models.Communication)
    if user_id:
        # Check if user is sender or recipient
        query = query.filter((models.Communication.sender_id == user_id) | (models.Communication.recipient_id == user_id))
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/communications", response_model=schemas.Communication)
async def create_communication(item: schemas.CommunicationCreate, db: AsyncSession = Depends(get_db)):
    new_item = await crud.create(db, models.Communication, item)
    await manager.broadcast(json.dumps({"type": "COMMUNICATION_CREATED", "data": {"id": new_item.id}}))
    return new_item

@router.put("/communications/{item_id}", response_model=schemas.Communication)
async def update_communication(item_id: str, item: schemas.CommunicationCreate, db: AsyncSession = Depends(get_db)):
    updated_item = await crud.update_item(db, models.Communication, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "COMMUNICATION_UPDATED", "data": {"id": updated_item.id}}))
    return updated_item

@router.delete("/communications/{item_id}")
async def delete_communication(item_id: str, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_item(db, models.Communication, item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    await manager.broadcast(json.dumps({"type": "COMMUNICATION_DELETED", "data": {"id": item_id}}))
    return {"ok": True}

# --- DASHBOARD ---
@router.get("/dashboard/stats", response_model=schemas.DashboardStats)
async def read_dashboard_stats(db: AsyncSession = Depends(get_db)):
    return await crud.get_dashboard_stats(db)
