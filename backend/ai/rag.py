from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import models
import os

# Persist directory for ChromaDB
PERSIST_DIRECTORY = "./chroma_db"

class RAGService:
    def __init__(self):
        self.embeddings = OpenAIEmbeddings()
        self.vector_db = Chroma(
            persist_directory=PERSIST_DIRECTORY,
            embedding_function=self.embeddings
        )

    async def ingest_sites(self, db: AsyncSession):
        """Ingests Site data into the vector store."""
        result = await db.execute(select(models.Site))
        sites = result.scalars().all()
        
        documents = []
        for site in sites:
            # Create a text representation of the site
            content = f"Site: {site.site_name} (ID: {site.id})\n" \
                      f"Number: {site.site_number}\n" \
                      f"Investigator: {site.principal_investigator}\n" \
                      f"Location: {site.city}, {site.state}, {site.country}\n" \
                      f"Status: {site.status}\n" \
                      f"Enrollment: {site.current_enrollment}/{site.enrollment_target}"
            
            documents.append(content)
            
        if documents:
            text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
            docs = text_splitter.create_documents(documents)
            self.vector_db.add_documents(docs)
            # self.vector_db.persist() # Chroma 0.4+ persists automatically or via other methods, but usually auto-persists on update in newer versions

    def retrieve(self, query: str, k: int = 3):
        """Retrieves relevant documents for a query."""
        return self.vector_db.similarity_search(query, k=k)

rag_service = RAGService()
