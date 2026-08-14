import { useEffect, useState } from "react";
import axios from "axios";
import AuthNavbar from "../components/AuthNavbar";
import { useNavigate } from "react-router-dom";
import InterviewCard from "../components/InterviewCard";

function History() {
    const [interviews, setInterviews] = useState([]);
    const navigate = useNavigate();

  useEffect(() => {

    async function getInterviews() {

        const token = localStorage.getItem("token");

        const response = await axios.get("http://localhost:5000/interviews", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setInterviews(response.data.interviews);
        console.log(token);
        console.log(localStorage.getItem("token"));

        console.log(response.data);
    }

    getInterviews();

}, []);
    return (
        <>
            <AuthNavbar />
            <h1>Interview History</h1>
            {interviews.length === 0 ? (
                <div className="recent-card">
                    <p>No interviews yet.</p>
                </div>
            ):interviews.map((interview) => (

                     <InterviewCard
                        key={interview._id}
                        interview={interview}
                    />

                ))
            }
        </>
    );
}

export default History;