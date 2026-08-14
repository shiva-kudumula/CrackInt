import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import AuthNavbar from "../components/AuthNavbar";
import "./InterviewResult.css";
import Loader from "../components/Loader";

function InterviewResult() {

    const { id } = useParams();

        const [interview, setInterview] = useState(null);

        useEffect(() => {
            async function getInterview() {
                try {
                    const token = localStorage.getItem("token");

                    const response = await axios.get(
                        `https://crackint.onrender.com/interview/${id}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    console.log("Interview Result:", response.data.interview);

                    setInterview(response.data.interview);

                } catch (error) {
                    console.log(error.response?.data || error.message);
                }
            }

            getInterview();
        }, [id]);

    
    console.log("Interview Result:", interview);

    if (!interview) {
        return <><AuthNavbar /><Loader label="Loading your interview results…" /></>;
    }
   
    const totalScore = interview.questions.reduce((sum, question) => {
        return sum + question.score;
    }, 0);

    const maxScore = interview.questions.length * 10;

       return (
            <div>
                <AuthNavbar />

                

                <div className="interview-result-container">

                    <h1>Interview Result</h1>

                     


                    <div className="result-info">

                        <div className="overall-score">
                        <h2>
                            Overall Score: {totalScore} / {maxScore}
                        </h2>
                    </div>
                        <p>
                            <strong>Role:</strong> {interview.role}
                        </p>

                        <p>
                            <strong>Difficulty:</strong> {interview.difficulty}
                        </p>

                        <p>
                            <strong>Total Questions:</strong> {interview.questions.length}
                        </p>
                    </div>

                   
                    {interview.questions.map((question, index) => (
                        <div
                            className="question-result-card"
                            key={question._id}
                        >
                            <h2>Question {index + 1}</h2>

                            <p>
                                <strong>Question:</strong> {question.question}
                            </p>

                            <p>
                                <strong>Your Answer:</strong> {question.userAnswer}
                            </p>

                            <p className="question-score">
                                Score: {question.score}/10
                            </p>

                            <p>
                                <strong>Feedback:</strong>
                            </p>

                            <div className="question-feedback">
                                {question.feedback}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        );
}
export default InterviewResult;
