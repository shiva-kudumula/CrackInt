import { useEffect, useState } from "react";
import axios from "axios";
import AuthNavbar from "../components/AuthNavbar";
import InterviewCard from "../components/InterviewCard";
import "./Dashboard.css";

function History() {
    const [interviews, setInterviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");

    const handleDelete = async (interviewId) => {
        if (!window.confirm("Delete this interview permanently? This cannot be undone.")) return;

        setDeletingId(interviewId);
        setError("");
        try {
            await axios.delete(`https://crackint.onrender.com/interview/${interviewId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            setInterviews((currentInterviews) => currentInterviews.filter(
                (interview) => interview._id !== interviewId,
            ));
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Unable to delete this interview. Please try again.");
        } finally {
            setDeletingId(null);
        }
    };

  useEffect(() => {

    async function getInterviews() {

        const token = localStorage.getItem("token");

        try {
          const response = await axios.get("https://crackint.onrender.com/interviews", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

          setInterviews(response.data.interviews);
        } catch (error) {
          console.error("Unable to load interview history:", error);
        } finally {
          setIsLoading(false);
        }
    }

    getInterviews();

}, []);
    return (
        <>
            <AuthNavbar />
            <main className="dashboard history-page">
            <h1>Interview History</h1>
            {error && <p className="error" role="alert">{error}</p>}
            {!isLoading && (interviews.length === 0 ? (
                <div className="recent-card">
                    <p>No interviews yet.</p>
                </div>
            ):interviews.map((interview) => (

                     <InterviewCard
                        key={interview._id}
                        interview={interview}
                        onDelete={handleDelete}
                        isDeleting={deletingId === interview._id}
                    />

                )))
            }
            </main>
        </>
    );
}

export default History;
