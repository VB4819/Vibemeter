from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import os
from groq import Groq

# Initialize Groq client
groq_client = Groq(api_key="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")

app = FastAPI(title="Vibemeter Backend with Groq")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    message: str
    employee_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    model: str = "llama3-8b-8192"

@app.get("/")
async def root():
    return {"message": "Vibemeter Backend with Groq/Llama is running!", "status": "success"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "vibemeter-backend-groq"}

@app.post("/api/chat/groq", response_model=ChatResponse)
async def groq_chat(chat_request: ChatMessage):
    """
    Chat endpoint using Groq/Llama model
    """
    try:
        # System prompt for VibeMeter
        system_prompt = """You are VibeMeter Assistant, an AI chatbot designed to help with employee engagement and well-being analysis. 
        
        Your role is to:
        1. Provide insights about employee engagement and well-being
        2. Answer questions about workplace trends and patterns
        3. Suggest improvements for employee satisfaction
        4. Help analyze survey responses and feedback
        5. Provide personalized recommendations
        
        Always maintain a professional, empathetic, and helpful tone."""
        
        # Create chat completion
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": chat_request.message
                }
            ],
            model="llama3-8b-8192",
            max_tokens=1024,
            temperature=0.7,
            top_p=1,
            stop=None,
            stream=False,
        )
        
        response = chat_completion.choices[0].message.content
        
        return ChatResponse(response=response)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat processing failed: {str(e)}")

@app.get("/api/test-groq")
async def test_groq():
    """Test endpoint to verify Groq connection"""
    try:
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": "Hello! Can you confirm you're working?"
                }
            ],
            model="llama3-8b-8192",
            max_tokens=100,
            temperature=0.5,
        )
        
        response = chat_completion.choices[0].message.content
        return {"status": "success", "response": response, "model": "llama3-8b-8192"}
        
    except Exception as e:
        return {"status": "error", "error": str(e)}

@app.get("/api/chat/insights")
async def get_engagement_insights():
    """Get engagement insights using Groq/Llama"""
    try:
        prompt = """As VibeMeter Assistant, provide general insights about employee engagement in the workplace. 
        Include best practices, common challenges, and actionable recommendations for improving employee satisfaction."""
        
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are VibeMeter Assistant, an expert in employee engagement and workplace well-being."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model="llama3-8b-8192",
            max_tokens=1024,
            temperature=0.7,
        )
        
        insights = chat_completion.choices[0].message.content
        return {"insights": insights}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get insights: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
