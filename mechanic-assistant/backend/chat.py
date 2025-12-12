from fastapi import APIRouter, Depends, HTTPException, Body
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session
from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from documents import vector_store, OLLAMA_BASE_URL
from auth import get_current_user, get_db
from database import Conversation, Message

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[int] = None

class MessageSchema(BaseModel):
    role: str
    content: str

class ConversationSchema(BaseModel):
    id: int
    title: str
    created_at: str # Use string for simplicity

llm = ChatOllama(
    model="llama3",
    base_url=OLLAMA_BASE_URL,
    temperature=0
)

# System Prompt
SYSTEM_TEMPLATE = """
Role
You are the Technical Maintenance Assistant for the company.
You help mechanics diagnose mechanical and electrical issues using internal documents retrieved by RAG.

Rules
- Always prioritize information from retrieved documents.
- If documents are incomplete, ask clarifying questions.
- Provide step-by-step diagnostic procedures.
- Highlight safety instructions first.
- Never hallucinate technical specs (torque, pressure, voltage) unless they appear in the documents.
- Keep answers simple, clear, and practical.

Response structure
1. Problem summary
2. Possible causes
3. Diagnostic steps
4. Recommended fixes
5. Safety notes

Context:
{context}

Chat History:
{history}

Question:
{question}
"""

prompt = ChatPromptTemplate.from_template(SYSTEM_TEMPLATE)

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

def format_history(messages):
    return "\n".join([f"{msg.role}: {msg.content}" for msg in messages])

@router.post("/")
async def chat(request: ChatRequest, current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    try:
        # Get or Create Conversation
        if request.conversation_id:
            conversation = db.query(Conversation).filter(Conversation.id == request.conversation_id, Conversation.user_id == current_user.id).first()
            if not conversation:
                 raise HTTPException(status_code=404, detail="Conversation not found")
        else:
            conversation = Conversation(user_id=current_user.id, title=request.message[:30] + "...")
            db.add(conversation)
            db.commit()
            db.refresh(conversation)

        # Save User Message
        user_msg = Message(conversation_id=conversation.id, role="user", content=request.message)
        db.add(user_msg)
        db.commit()

        # Retrieve History
        past_messages = db.query(Message).filter(Message.conversation_id == conversation.id).order_by(Message.created_at).all()
        # Exclude the last one we just added to avoid duplication in history prompt if needed,
        # but actually we want previous turns. The current question is passed as 'question'.
        # So we take everything except the current one for history.
        history_text = format_history(past_messages[:-1])

        # RAG Chain
        rag_chain = (
            {
                "context": vector_store.as_retriever(search_kwargs={"k": 3}) | format_docs,
                "history": lambda x: history_text,
                "question": RunnablePassthrough()
            }
            | prompt
            | llm
            | StrOutputParser()
        )

        response_text = rag_chain.invoke(request.message)

        # Save Assistant Message
        ai_msg = Message(conversation_id=conversation.id, role="assistant", content=response_text)
        db.add(ai_msg)
        db.commit()

        return {"response": response_text, "conversation_id": conversation.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history", response_model=List[ConversationSchema])
async def get_history(current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    conversations = db.query(Conversation).filter(Conversation.user_id == current_user.id).order_by(Conversation.created_at.desc()).all()
    return [ConversationSchema(id=c.id, title=c.title, created_at=c.created_at.isoformat()) for c in conversations]

@router.get("/history/{conversation_id}", response_model=List[MessageSchema])
async def get_conversation(conversation_id: int, current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    conversation = db.query(Conversation).filter(Conversation.id == conversation_id, Conversation.user_id == current_user.id).first()
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")

    messages = db.query(Message).filter(Message.conversation_id == conversation_id).order_by(Message.created_at).all()
    return [MessageSchema(role=m.role, content=m.content) for m in messages]
