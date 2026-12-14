# CrackInt · AI mock interviews

[Try CrackInt](https://crack-int.vercel.app/) · [Interview controller](backend/controllers/interviewController.js) · [Voice flow](frontend/src/pages/Interview.jsx)

Choose a role and difficulty, answer generated questions by voice or keyboard, then review AI feedback and interview history.

**Engineering highlights** — Express scopes submissions to the signed-in user. Only answers are copied onto the stored questions. Gemini evaluates the responses. The browser requests a short-lived AssemblyAI token from the authenticated API and streams microphone input directly to AssemblyAI.

## Quick start

Use Node.js 24, npm and a development MongoDB database. From the cloned repository, open two terminals.

1. In `backend/`, run `npm ci`. Copy `.env.example` to `.env`. Set `MONGODB_URI`, a private random `JWT_SECRET`, `GEMINI_API_KEY` and, for voice, `ASSEMBLYAI_API_KEY`. Run `npm test` for offline checks, then `npm start`.
2. In `frontend/`, run `npm ci`. Copy `.env.example` to `.env` for `VITE_API_URL=http://localhost:5000`. Run `npm run dev` and open the printed URL. Use localhost or HTTPS for microphone permissions.
3. Register with fictional data. Start a short interview and confirm that feedback appears in history. Provider quotas may interrupt generation or transcription. Review generated advice critically.

## Deployment and account migration

Build `frontend/` with `npm run build`, serve `dist/` through Vercel and set `VITE_API_URL` to the API origin without an /api suffix. Run `npm start` in `backend/` on Render. Keep provider keys on the server.

**Before release**, configure a fresh random JWT secret and deploy both parts together. Existing sessions must sign in again. New passwords are hashed with scrypt. Older records are upgraded on successful login. Inactive legacy records still need a controlled migration or password reset. Back up the database before migration. Review historical logs and revoke previously issued tokens through the secret change.

## Architecture and implementation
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
│   └── .env.example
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
