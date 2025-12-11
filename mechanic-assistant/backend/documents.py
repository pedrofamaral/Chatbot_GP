from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from typing import List
import shutil
import os
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from qdrant_client import QdrantClient
from qdrant_client.http import models
from langchain_ollama import OllamaEmbeddings
from langchain_community.vectorstores import Qdrant
from auth import get_current_user

router = APIRouter()

UPLOAD_DIR = "/app/data/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

QDRANT_URL = os.getenv("QDRANT_URL", "http://qdrant:6333")
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://ollama:11434")

# Initialize Qdrant Client
client = QdrantClient(url=QDRANT_URL)
COLLECTION_NAME = "mechanic_docs"

# Ensure Collection Exists
try:
    client.get_collection(COLLECTION_NAME)
except Exception:
    try:
        client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=models.VectorParams(size=768, distance=models.Distance.COSINE), # nomic-embed-text size
        )
    except Exception as e:
        print(f"Warning: Could not connect to Qdrant or create collection: {e}")

embeddings = OllamaEmbeddings(
    model="nomic-embed-text",
    base_url=OLLAMA_BASE_URL
)

vector_store = Qdrant(
    client=client,
    collection_name=COLLECTION_NAME,
    embeddings=embeddings,
)

@router.post("/upload")
async def upload_document(file: UploadFile = File(...), current_user = Depends(get_current_user)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Ingest
    try:
        if file.filename.endswith(".pdf"):
            loader = PyPDFLoader(file_path)
        else:
            loader = TextLoader(file_path)

        documents = loader.load()
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
        chunks = text_splitter.split_documents(documents)

        # Add to Vector Store
        vector_store.add_documents(chunks)

        return {"filename": file.filename, "chunks": len(chunks), "status": "Ingested successfully"}
    except Exception as e:
        # In a real app, you might want to cleanup the file if ingestion fails
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/list")
async def list_documents(current_user = Depends(get_current_user)):
    files = os.listdir(UPLOAD_DIR)
    return {"documents": files}
