# 🎯 TaskFlow - AI-Powered Task Management

Smart task management with AI-powered suggestions using Google Gemini.

## ✨ Features

- 📋 Full CRUD Operations
- 🤖 AI Task Suggestions (priority, deadline, breakdown)
- 🎯 Goal Mode (AI breaks goals into tasks)
- 📊 Real-time Statistics Dashboard
- 🎨 Modern Warm UI Design
- 📱 Fully Responsive

## 🛠️ Tech Stack

**Frontend:** React 18 + Vite + Tailwind CSS + Context API  
**Backend:** Node.js + Express + MongoDB + Gemini AI  

## 🏃 Running Locally

### Prerequisites
- Node.js v18+
- MongoDB running
- Gemini API key from [Google AI Studio](https://aistudio.google.com)

### Setup

1. Clone the repo:
```bash
git clone https://github.com/AryanSinghal88/taskflow-ai.git
```

2. Setup Backend:
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and Gemini API key
npm run dev
```

3. Setup Frontend (new terminal):
```bash
cd client
npm install
npm run dev
```

4. Visit `http://localhost:5173`

## 🎯 AI Features

**Smart Suggestions:** Analyzes task titles to suggest priority, deadlines, and subtask breakdowns.

**Goal Mode:** Input a big goal → AI generates 5-7 actionable tasks with timeframes.



Built with React, Node.js, and AI ✨