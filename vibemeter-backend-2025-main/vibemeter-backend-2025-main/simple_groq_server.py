"""
Simple FastAPI server to test Groq endpoints without database dependencies
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import os
import sys
from dotenv import load_dotenv
import json
import random
from datetime import datetime, timedelta

# Load environment variables
load_dotenv()

# Add the app directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

# Import Groq functionality
try:
    from app.ml.groq_chatbot import process_chat_message, get_insights
except ImportError as e:
    print(f"Import error: {e}")
    
    # Fallback implementation
    def process_chat_message(message: str, employee_id: Optional[str] = None) -> str:
        return f"Echo: {message} (Groq not available)"
    
    def get_insights() -> str:
        return "Sample insights: Employee engagement is improving across the board."

app = FastAPI(title="VibeMeter API Server")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ChatMessage(BaseModel):
    message: str
    employee_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str

# Employee data models
class Employee(BaseModel):
    employee_id: str
    name: str
    email: str
    department: str
    position: str
    engagement_score: float
    performance_rating: float
    is_verified: bool
    profile_picture: str
    risk_category: str
    phone: str
    hire_date: str

class EmployeeMetrics(BaseModel):
    employee_id: str
    weekly_hours: float
    productivity_score: float
    collaboration_score: float
    wellbeing_score: float
    attendance_rate: float

class DashboardStats(BaseModel):
    total_employees: int
    engagement_score: float
    performance_score: float
    attendance_rate: float
    active_surveys: int
    pending_actions: int

# Mock data generators
def generate_employee_data() -> List[Employee]:
    departments = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations"]
    positions = ["Manager", "Senior Developer", "Analyst", "Coordinator", "Specialist", "Lead"]
    names = ["John Smith", "Sarah Johnson", "Mike Davis", "Emily Brown", "David Wilson", 
             "Lisa Garcia", "Tom Anderson", "Maria Rodriguez", "James Taylor", "Anna Martinez",
             "Robert Lee", "Jessica White", "Chris Thompson", "Amanda Clark", "Daniel Harris"]
    
    employees = []
    for i in range(15):
        risk_score = random.uniform(0, 100)
        risk_category = "high" if risk_score >= 75 else "medium" if risk_score >= 50 else "low"
        
        # Generate realistic hire dates (within last 5 years)
        hire_date = datetime.now() - timedelta(days=random.randint(30, 1825))
        
        employee = Employee(
            employee_id=f"EMP{str(i+1).zfill(4)}",
            name=random.choice(names),
            email=f"employee{i+1}@company.com",
            department=random.choice(departments),
            position=random.choice(positions),
            engagement_score=random.uniform(60, 95),
            performance_rating=random.uniform(3.0, 5.0),
            is_verified=random.choice([True, False]),
            profile_picture=f"avatar{(i % 4) + 1}.jpg",
            risk_category=risk_category,
            phone=f"+1 ({random.randint(200, 999)}) {random.randint(200, 999)}-{random.randint(1000, 9999)}",
            hire_date=hire_date.strftime("%Y-%m-%d")
        )
        employees.append(employee)
    
    return employees

def generate_metrics_data(employee_id: str) -> EmployeeMetrics:
    return EmployeeMetrics(
        employee_id=employee_id,
        weekly_hours=random.uniform(35, 45),
        productivity_score=random.uniform(70, 95),
        collaboration_score=random.uniform(65, 90),
        wellbeing_score=random.uniform(60, 85),
        attendance_rate=random.uniform(85, 98)
    )

def generate_dashboard_stats() -> DashboardStats:
    return DashboardStats(
        total_employees=15,
        engagement_score=random.uniform(75, 85),
        performance_score=random.uniform(80, 90),
        attendance_rate=random.uniform(85, 95),
        active_surveys=random.randint(2, 5),
        pending_actions=random.randint(5, 15)
    )

@app.get("/")
async def root():
    return {"message": "VibeMeter API Server is running"}

# Employee data endpoints
@app.get("/api/employees", response_model=List[Employee])
async def get_all_employees():
    """Get all employees with their basic information"""
    return generate_employee_data()

@app.get("/api/employees/risk-categorization")
async def get_employee_risk_categorization():
    """Get employees categorized by risk level"""
    employees = generate_employee_data()
    
    categorized = {
        "high_risk_employees": [emp for emp in employees if emp.risk_category == "high"],
        "medium_risk_employees": [emp for emp in employees if emp.risk_category == "medium"],
        "low_risk_employees": [emp for emp in employees if emp.risk_category == "low"]
    }
    
    return categorized

@app.get("/api/employees/{employee_id}", response_model=Employee)
async def get_employee_by_id(employee_id: str):
    """Get specific employee by ID"""
    employees = generate_employee_data()
    employee = next((emp for emp in employees if emp.employee_id == employee_id), None)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee

@app.get("/api/employees/{employee_id}/metrics", response_model=EmployeeMetrics)
async def get_employee_metrics(employee_id: str):
    """Get performance metrics for a specific employee"""
    return generate_metrics_data(employee_id)

@app.get("/api/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats():
    """Get overall dashboard statistics"""
    return generate_dashboard_stats()

@app.get("/api/dashboard/employee/{employee_id}")
async def get_employee_dashboard_data(employee_id: str):
    """Get dashboard data for a specific employee"""
    employees = generate_employee_data()
    employee = next((emp for emp in employees if emp.employee_id == employee_id), None)
    
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
      # Generate mock dashboard data structure similar to the original backend
    dashboard_data = {
        "data": {
            "user_data": {
                "employee_id": employee.employee_id,
                "employee_name": employee.name,
                "email": employee.email,
                "phone": employee.phone,
                "hire_date": employee.hire_date,
                "department": employee.department,
                "position": employee.position,
                "engagement_score": employee.engagement_score,
                "performance_rating": employee.performance_rating,
                "profile_picture": employee.profile_picture,
                "is_verified": employee.is_verified,
                "created_at": employee.hire_date  # Use hire_date as created_at for compatibility
            },
            "awards": [
                {
                    "id": "1",
                    "title": "Employee of the Month",
                    "description": "Outstanding performance in Q4",
                    "date": (datetime.now() - timedelta(days=30)).strftime("%Y-%m-%d"),
                    "category": "Performance"
                },
                {
                    "id": "2", 
                    "title": "Team Player",
                    "description": "Excellent collaboration skills",
                    "date": (datetime.now() - timedelta(days=60)).strftime("%Y-%m-%d"),
                    "category": "Teamwork"
                }
            ]
        }
    }
    
    return dashboard_data

# Chat endpoints
@app.post("/api/chat/groq", response_model=ChatResponse)
async def groq_chat(chat_request: ChatMessage):
    """
    Chat endpoint using Groq/Llama model
    """
    try:
        response = process_chat_message(
            message=chat_request.message, 
            employee_id=chat_request.employee_id
        )
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat processing failed: {str(e)}")

@app.get("/api/chat/insights")
async def get_groq_insights():
    """
    Get general engagement insights using Groq/Llama
    """
    try:
        insights = get_insights()
        return {"insights": insights}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get insights: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
