from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from database import get_db
from ai.agents import agent_service
from ai.rag import rag_service

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        response = await agent_service.run_agent(request.message)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/ingest")
async def ingest_endpoint(db: AsyncSession = Depends(get_db)):
    """Triggers ingestion of data into the RAG vector store."""
    try:
        await rag_service.ingest_sites(db)
        return {"status": "success", "message": "Data ingestion completed."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
