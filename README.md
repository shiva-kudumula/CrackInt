# CrackInt

### AI-Powered Mock Interview Platform

CrackInt is a full-stack AI-powered mock interview platform that simulates technical interviews using **AI-generated questions, real-time speech transcription, and AI-based answer evaluation**.

The platform allows users to configure an interview, answer questions using their voice, receive real-time transcription, and get AI-generated scores and feedback.

## 🚀 Live Demo

https://crack-int.vercel.app

## 💻 GitHub Repository

https://github.com/shiva-kudumula/CrackInt

---

## ✨ Features

* 🔐 User registration and JWT authentication
* 🛡️ Protected routes
* 🎯 Interview configuration by role, difficulty, and number of questions
* 🤖 AI-generated interview questions using Gemini
* 🎙️ Real-time speech-to-text using AssemblyAI Streaming
* 🔊 Text-to-speech for interview questions
* 🧠 AI-based answer evaluation
* 📊 Question-level scores and feedback
* 📈 Overall interview score
* 🗂️ Interview history
* 💾 Persistent interview data using MongoDB
* 🌐 Production deployment with Vercel, Render, and MongoDB Atlas

---

## 🧠 How It Works

The core interview pipeline is:

```text
Candidate
   │
   ▼
Microphone
   │
   ▼
AssemblyAI Streaming
   │
   ▼
Real-time Transcript
   │
   ▼
Gemini AI
   │
   ▼
Answer Evaluation
   │
   ▼
Score + Feedback
   │
   ▼
Interview Result
```

The frontend communicates with the Express backend, which handles authentication, interview management, database operations, and AI processing.

---

## 🏗️ Architecture

```text
                    ┌─────────────────┐
                    │   React + Vite  │
                    │    Frontend     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │     Express     │
                    │     Backend     │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌──────────┐   ┌───────────┐   ┌──────────┐
        │   JWT    │   │  Gemini   │   │ MongoDB  │
        │   Auth   │   │    AI     │   │  Atlas   │
        └──────────┘   └───────────┘   └──────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   AssemblyAI    │
                    │    Streaming    │
                    └─────────────────┘
```

The backend follows a route → middleware → controller → model/service architecture.

```text
React
  ↓
Express
  ↓
Routes
  ↓
JWT Middleware
  ↓
Controllers
  ↓
MongoDB / Gemini / AssemblyAI
  ↓
Response
  ↓
React
```

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js
* JWT
* Mongoose
* Axios

### Database

* MongoDB
* MongoDB Atlas

### AI & Voice

* Google Gemini
* AssemblyAI Streaming API
* Browser Speech Synthesis

### Deployment

* Vercel — Frontend
* Render — Backend
* MongoDB Atlas — Database

### Version Control

* Git
* GitHub

---

## 🔐 Authentication

CrackInt uses JWT-based authentication.

```text
Register
   ↓
Login
   ↓
JWT Generated
   ↓
JWT Stored
   ↓
Protected API Requests
   ↓
JWT Verification
   ↓
Authorized User
```

Protected routes use the authenticated user's ID from the JWT rather than trusting a user ID supplied by the frontend.

---

## 🤖 AI Interview Flow

### 1. Interview Setup

The user selects:

* Interview role
* Difficulty
* Number of questions

### 2. Question Generation

Gemini generates interview questions based on the selected configuration.

The generated questions are stored with the interview record.

### 3. Voice Interview

The candidate starts the interview and speaks through the microphone.

Audio is streamed to AssemblyAI, which produces a real-time transcript.

### 4. Answer Evaluation

The submitted answer is evaluated by Gemini using:

* Interview question
* Expected answer
* Candidate's answer

Gemini returns:

```json
{
  "score": 8,
  "feedback": "The answer demonstrates..."
}
```

### 5. Results

The application stores the evaluation and displays:

* Overall score
* Individual question
* Candidate answer
* Question-level score
* AI feedback

---

## 🎙️ Real-Time Speech Pipeline

The original implementation used the browser's Speech Recognition API.

However, transcription was not reliable enough for the intended interview experience.

The speech architecture was therefore upgraded to AssemblyAI Streaming:

```text
Browser Microphone
        ↓
Temporary AssemblyAI Token
        ↓
AssemblyAI Streaming WebSocket
        ↓
Live Transcript
        ↓
Gemini Evaluation
        ↓
Interview Result
```

The AssemblyAI API key remains on the backend. The frontend receives a temporary token rather than directly accessing the secret API key.

---

## 📁 Project Structure

```text
CrackInt/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── interviewController.js
│   │   └── speechController.js
│   │
│   ├── middleware/
│   │   └── authenticateToken.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Interview.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── interviewRoutes.js
│   │   └── speechRoutes.js
│   │
│   ├── gemini.js
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Local Setup

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* MongoDB or a MongoDB Atlas database
* Git

You will also need API credentials for:

* Google Gemini
* AssemblyAI

### 1. Clone the repository

```bash
git clone https://github.com/shiva-kudumula/CrackInt.git

cd CrackInt
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
ASSEMBLYAI_API_KEY=your_assemblyai_api_key
```

Never commit `.env` or API keys to GitHub.

### 4. Start the backend

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend will then be available through the local Vite development server.

---

## 🔄 Git Workflow

The project uses Git for version control.

Typical development workflow:

```text
Modify Code
    ↓
git status
    ↓
git add .
    ↓
git commit -m "Meaningful message"
    ↓
git push
```

Environment files, dependencies, build files, and other local-only files are excluded through `.gitignore`.

---

## 🧩 Key Engineering Challenges

### Browser Speech Recognition

Browser-based speech recognition was initially used but did not provide reliable transcription.

This led to the decision to integrate AssemblyAI Streaming instead.

### Authentication

JWT authentication was implemented to protect user-specific resources such as interviews and interview history.

### AI Response Handling

Gemini responses needed to be parsed and converted into structured application data for scores and feedback.

### Backend Architecture

As the application grew, backend logic was refactored from a single server file into:

```text
Routes
   ↓
Middleware
   ↓
Controllers
   ↓
Models / Services
```

This kept the API behavior intact while improving separation of responsibilities.

### Production Deployment

The application was deployed using:

```text
Frontend → Vercel
Backend  → Render
Database → MongoDB Atlas
```

Production testing covered registration, login, authentication, interview creation, question generation, interview submission, history retrieval, database persistence, and result display.

---

## 📚 What I Learned

Building CrackInt helped me understand how different parts of a real application work together.

Some of the key areas I worked with:

* React application architecture
* REST APIs
* Express middleware
* JWT authentication
* MongoDB data modeling
* Frontend ↔ backend communication
* AI API integration
* Prompt engineering
* Structured AI responses
* Real-time streaming
* WebSockets
* Speech-to-text
* Text-to-speech
* Backend architecture and refactoring
* Git and GitHub
* Environment variables and API security
* Production deployment
* Debugging production issues

The biggest lesson was that learning a technology independently is very different from making multiple technologies work together inside a real application.

---

## 🚀 Future Improvements

Possible future improvements include:

* More detailed interview analytics
* Improved AI evaluation criteria
* Better error handling and fallback mechanisms
* Additional interview categories
* Resume-based interview questions
* More detailed performance tracking
* Improved scalability and AI request optimization

---

## 👨‍💻 Author

**Shiva Kumar Kudumula**

GitHub: https://github.com/shiva-kudumula

---

## 📄 License

This project is currently intended primarily as a learning and portfolio project.
