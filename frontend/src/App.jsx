import { useEffect, useState } from "react";
import api from "./api";
import AuthNavbar from "./components/AuthNavbar";
import InterviewCard from "./components/InterviewCard";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import InterviewSetup from "./pages/InterviewSetup";
import Interview from "./pages/Interview";
import History from "./pages/History";
import ProtectedRoute from "./components/ProtectedRoute";
import InterviewResult from "./pages/InterviewResult";

function ResumeInterviews() {
  const [pending, setPending] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api.get("/interviews", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      signal: controller.signal,
      timeout: 90000,
    }).then(({ data }) => {
      const unfinished = data.interviews.filter(({ questions }) =>
        questions?.length && questions.some(q => q.score === undefined || !q.feedback)
      );
      if (!controller.signal.aborted) setPending(unfinished);
    }).catch(err => {
      if (!controller.signal.aborted) {
        setError(err.response?.status === 401 ? "expired" : "unavailable");
      }
    });
    return () => controller.abort();
  }, [attempt]);

  return (
    <>
      <AuthNavbar />
      <main className="dashboard history-page">
        <h1>Resume an interview</h1>
        {error === "expired" ? (
          <p role="alert">Your session expired. <Link to="/login">Sign in again</Link></p>
        ) : error ? (
          <div role="alert">
            <p>Couldn’t load your interviews.</p>
            <button className="result-btn" onClick={() => {
              setError("");
              setAttempt(n => n + 1);
            }}>Try again</button>
          </div>
        ) : !pending ? (
          <p role="status">Loading interviews… The server may take a minute to wake up.</p>
        ) : pending.length ? (
          pending.map(interview => <InterviewCard key={interview._id} interview={interview} />)
        ) : (
          <div className="recent-card">
            <p>No unfinished interviews.</p>
            <Link to="/interview-setup">Start a new interview</Link>
            {" · "}
            <Link to="/history">View history</Link>
          </div>
        )}
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/interview-setup" element={
          <ProtectedRoute>
            <InterviewSetup />
          </ProtectedRoute>
        } />
        <Route path="/interview/:id" element={
          <ProtectedRoute>
            <Interview />
          </ProtectedRoute>
        } />
        <Route path="/resume" element={
          <ProtectedRoute>
            <ResumeInterviews />
          </ProtectedRoute>
        } />
        <Route path="/history" element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        } />
        <Route path="/interview-result/:id" element={
          <ProtectedRoute>
            <InterviewResult/>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
