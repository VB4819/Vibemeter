import json
import os
from typing import Dict, List, Optional

import pandas as pd
from groq import Groq

# Initialize Groq client
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Path to data files
DATA_DIR = "./app/data"
ACTIVITY_PATH = os.path.join(DATA_DIR, "activity_tracker_dataset.csv")
LEAVE_PATH = os.path.join(DATA_DIR, "leave_dataset.csv")
ONBOARDING_PATH = os.path.join(DATA_DIR, "onboarding_dataset.csv")
PERFORMANCE_PATH = os.path.join(DATA_DIR, "performance_dataset.csv")
REWARDS_PATH = os.path.join(DATA_DIR, "rewards_dataset.csv")
VIBEMETER_PATH = os.path.join(DATA_DIR, "vibemeter_dataset.csv")

class GroqChatbot:
    def __init__(self):
        self.client = groq_client
        self.model = "llama3-8b-8192"  # Using Llama 3 8B model
        self.conversation_history = []
        self.system_prompt = """You are VibeMeter Assistant, an AI chatbot designed to help with employee engagement and well-being analysis. 
        
        You have access to employee data including:
        - Activity tracking data
        - Leave records
        - Onboarding information
        - Performance metrics
        - Rewards and recognition data
        - Vibemeter survey responses
        
        Your role is to:
        1. Provide insights about employee engagement and well-being
        2. Answer questions about workplace trends and patterns
        3. Suggest improvements for employee satisfaction
        4. Help analyze survey responses and feedback
        5. Provide personalized recommendations
        
        Always maintain a professional, empathetic, and helpful tone. Protect employee privacy and provide actionable insights."""
        
    def load_datasets(self):
        """Load all datasets from CSV files"""
        datasets = {}
        try:
            if os.path.exists(ACTIVITY_PATH):
                datasets['activity'] = pd.read_csv(ACTIVITY_PATH)
            if os.path.exists(LEAVE_PATH):
                datasets['leave'] = pd.read_csv(LEAVE_PATH)
            if os.path.exists(ONBOARDING_PATH):
                datasets['onboarding'] = pd.read_csv(ONBOARDING_PATH)
            if os.path.exists(PERFORMANCE_PATH):
                datasets['performance'] = pd.read_csv(PERFORMANCE_PATH)
            if os.path.exists(REWARDS_PATH):
                datasets['rewards'] = pd.read_csv(REWARDS_PATH)
            if os.path.exists(VIBEMETER_PATH):
                datasets['vibemeter'] = pd.read_csv(VIBEMETER_PATH)
        except Exception as e:
            print(f"Error loading datasets: {e}")
        
        return datasets
    
    def get_data_summary(self) -> str:
        """Get a summary of available data for context"""
        datasets = self.load_datasets()
        summary = "Available data:\n"
        
        for name, df in datasets.items():
            if df is not None and not df.empty:
                summary += f"- {name.title()} data: {len(df)} records\n"
                if len(df.columns) > 0:
                    summary += f"  Columns: {', '.join(df.columns[:5])}{'...' if len(df.columns) > 5 else ''}\n"
        
        return summary
    
    def chat(self, user_message: str, employee_id: Optional[str] = None) -> str:
        """
        Process a chat message and return a response using Groq/Llama
        
        Args:
            user_message: The user's input message
            employee_id: Optional employee ID for personalized responses
            
        Returns:
            AI response string
        """
        try:
            # Add data context
            data_context = self.get_data_summary()
            
            # Build conversation messages
            messages = [
                {
                    "role": "system",
                    "content": f"{self.system_prompt}\n\n{data_context}"
                }
            ]
            
            # Add conversation history (last 10 messages)
            messages.extend(self.conversation_history[-10:])
            
            # Add current user message
            messages.append({
                "role": "user",
                "content": user_message
            })
            
            # Get response from Groq/Llama
            chat_completion = self.client.chat.completions.create(
                messages=messages,
                model=self.model,
                max_tokens=1024,
                temperature=0.7,
                top_p=1,
                stop=None,
                stream=False,
            )
            
            response = chat_completion.choices[0].message.content
            
            # Update conversation history
            self.conversation_history.append({
                "role": "user",
                "content": user_message
            })
            self.conversation_history.append({
                "role": "assistant",
                "content": response
            })
            
            return response
            
        except Exception as e:
            error_msg = f"Error in chat processing: {str(e)}"
            print(error_msg)
            return "I apologize, but I'm experiencing technical difficulties. Please try again later."
    
    def analyze_employee_sentiment(self, employee_id: str) -> str:
        """Analyze sentiment for a specific employee"""
        try:
            datasets = self.load_datasets()
            
            # Get employee-specific data
            employee_data = {}
            for name, df in datasets.items():
                if 'Employee_ID' in df.columns:
                    emp_data = df[df['Employee_ID'] == employee_id]
                    if not emp_data.empty:
                        employee_data[name] = emp_data.to_dict('records')
            
            if not employee_data:
                return f"No data found for employee {employee_id}"
            
            prompt = f"""Analyze the following employee data and provide insights about their engagement, well-being, and performance trends:

Employee ID: {employee_id}
Data: {json.dumps(employee_data, indent=2, default=str)}

Please provide:
1. Overall sentiment analysis
2. Key insights and patterns
3. Recommendations for improvement
4. Any areas of concern
"""
            
            response = self.chat(prompt)
            return response
            
        except Exception as e:
            return f"Error analyzing employee sentiment: {str(e)}"
    
    def get_engagement_insights(self) -> str:
        """Get general engagement insights from all data"""
        try:
            datasets = self.load_datasets()
            
            # Create summary statistics
            insights = []
            
            if 'vibemeter' in datasets and not datasets['vibemeter'].empty:
                df = datasets['vibemeter']
                avg_rating = df.get('Rating', pd.Series()).mean()
                insights.append(f"Average vibemeter rating: {avg_rating:.2f}")
            
            if 'activity' in datasets and not datasets['activity'].empty:
                df = datasets['activity']
                insights.append(f"Activity tracking: {len(df)} records")
            
            if 'leave' in datasets and not datasets['leave'].empty:
                df = datasets['leave']
                insights.append(f"Leave records: {len(df)} entries")
            
            prompt = f"""Based on the following employee engagement data insights, provide a comprehensive analysis:

{chr(10).join(insights)}

Please analyze:
1. Overall employee engagement trends
2. Key patterns in the data
3. Areas for improvement
4. Actionable recommendations for HR and management
"""
            
            response = self.chat(prompt)
            return response
            
        except Exception as e:
            return f"Error getting engagement insights: {str(e)}"

# Create global chatbot instance
groq_chatbot = GroqChatbot()

# Convenience functions for API endpoints
def process_chat_message(message: str, employee_id: Optional[str] = None) -> str:
    """Process a chat message using Groq/Llama"""
    return groq_chatbot.chat(message, employee_id)

def analyze_employee(employee_id: str) -> str:
    """Analyze specific employee data"""
    return groq_chatbot.analyze_employee_sentiment(employee_id)

def get_insights() -> str:
    """Get general engagement insights"""
    return groq_chatbot.get_engagement_insights()
