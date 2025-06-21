from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Vibemeter Backend - Simplified")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Vibemeter Backend is running!", "status": "success"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "vibemeter-backend"}

@app.get("/api/test")
async def test_endpoint():
    return {"message": "API is working!", "version": "1.0.0"}
