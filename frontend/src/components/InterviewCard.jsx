import { useNavigate } from "react-router-dom";
import "../pages/Dashboard.css";

function InterviewCard({ interview }) {

    const navigate = useNavigate();

    const isCompleted = interview.questions.every(
        (question) =>
            question.score !== undefined &&
            question.feedback
    );

    return (
        <div className="recent-card">
            <h4>{interview.role}</h4>

            <p>
                {interview.difficulty} • {interview.numberOfQuestions} Questions
            </p>
         

           <div className="interview-footer">
                <span>
                    {isCompleted ? "✅ Completed" : "🟡 In Progress"}
                </span>

                <button
                    className="result-btn"
                    onClick={() => {
                        if (isCompleted) {
                            navigate(`/interview-result/${interview._id}`);
                        } 
                        else {
                           navigate(`/interview/${interview._id}`);
                        }
                    }}
                >
                    {isCompleted ? "View Results" : "Resume"}
                </button>
            </div>
        </div>
    );
}

export default InterviewCard;