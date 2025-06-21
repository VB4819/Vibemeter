# VibeMeter - Employee Engagement Platform

A comprehensive employee engagement and analytics platform built with React, FastAPI, and Groq AI integration.

## 🚀 Features

- **Employee Dashboard**: Personalized dashboards with metrics, contact details, and engagement scores
- **AI-Powered Chat**: Groq/Llama3 integration for intelligent employee assistance
- **Analytics & Metrics**: Real-time employee performance, engagement, and wellbeing tracking
- **Risk Categorization**: Automatic categorization of employees based on engagement levels
- **Award System**: Recognition and achievement tracking
- **Meeting Management**: Upcoming meetings and scheduling integration

## 🏗️ Project Structure

```
vibemeter/
├── vibemeter-frontend-2025-main/    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   ├── pages/                   # Application pages
│   │   ├── services/                # API services
│   │   ├── hooks/                   # Custom React hooks
│   │   └── store/                   # Redux store
│   └── package.json
├── vibemeter-backend-2025-main/     # FastAPI backend
│   ├── app/
│   │   ├── api/                     # API endpoints
│   │   ├── ml/                      # ML models and AI integration
│   │   ├── models/                  # Data models
│   │   └── utils/                   # Utility functions
│   ├── requirements.txt
│   └── simple_groq_server.py        # Main server file
└── README.md
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **FastAPI** for API development
- **Python 3.9+**
- **Groq AI** for chat functionality
- **SQLite** for data storage
- **Uvicorn** as ASGI server

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Python 3.9+
- Git

### Frontend Setup

```bash
cd vibemeter-frontend-2025-main/vibemeter-frontend-2025-main
pnpm install
cp .env.example .env  # Configure environment variables
pnpm dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
cd vibemeter-backend-2025-main/vibemeter-backend-2025-main
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env  # Configure environment variables
python simple_groq_server.py
```

The backend will be available at `http://localhost:8003`

### Environment Variables

#### Frontend (.env)
```
VITE_BACKEND_URL=http://localhost:8003
```

#### Backend (.env)
```
GROQ_API_KEY=your_groq_api_key_here
DATABASE_URL=sqlite:///./vibemeter.db
```

## 📱 Key Features

### Dashboard
- Employee profile with contact details
- Performance metrics and engagement scores
- Award and recognition tracking
- Upcoming meetings and calendar integration

### Employee Management
- Complete employee directory
- Risk categorization (High/Medium/Low)
- Performance analytics
- Engagement tracking

### AI Chat Assistant
- Groq/Llama3 powered conversational AI
- Employee-specific insights
- Real-time chat interface
- Contextual responses

### Analytics
- Real-time dashboard statistics
- Employee engagement trends
- Performance metrics
- Attendance tracking

## 🔧 Development

### Running Tests
```bash
# Frontend
cd vibemeter-frontend-2025-main/vibemeter-frontend-2025-main
pnpm test

# Backend
cd vibemeter-backend-2025-main/vibemeter-backend-2025-main
python -m pytest
```

### Building for Production
```bash
# Frontend
pnpm build

# Backend
# The FastAPI app can be deployed using Docker or traditional hosting
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Groq AI for the powerful language model integration
- React and FastAPI communities for excellent documentation
- All contributors who helped build this platform

## 📞 Support

For support, email support@vibemeter.com or join our Slack channel.

---

**Built with ❤️ by the VibeMeter Team**
