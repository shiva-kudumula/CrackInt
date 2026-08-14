import "./Dashboard.css";
import { Link,useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import  axios  from "axios";
import AuthNavbar from "../components/AuthNavbar";
import InterviewCard from "../components/InterviewCard";

function Dashboard() {
  const userName = localStorage.getItem("name");
  const Name=userName ? userName.trim().split(" ")[0]: "U"; 
  const [interviews, setInterviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const isNewUser = location.state?.isNewUser;

  const totalInterviews = interviews.length;


  const completedInterviewList = interviews.filter((interview) =>
    interview.questions.every(
        (question) =>
            question.score !== undefined &&
            question.feedback
    )
  );

  const completedInterviews = completedInterviewList.length;

  const totalScore = completedInterviewList.reduce((total, interview) => {
      return total + interview.questions.reduce((sum, question) => {
          return sum + question.score;
      }, 0);
  }, 0);

  const totalQuestions = completedInterviewList.reduce((total, interview) => {
    return total + interview.questions.length;
  }, 0);

  const averageScore =
    totalQuestions > 0
        ? Math.round((totalScore / (totalQuestions * 10)) * 100)
        : 0;
  useEffect(() => {

    async function getInterviews() {
          try {

              const token = localStorage.getItem("token");

              const response = await axios.get(
                  "https://crackint.onrender.com/interviews",
                  {
                      headers: {
                          Authorization: `Bearer ${token}`
                      }
                  }
              );

              console.log("Response:", response.data);

              setInterviews(response.data.interviews);

          } catch (error) {
              console.log(error.response?.data || error.message);
          } finally {
              setIsLoading(false);
          }
      }

    getInterviews();

}, []);

  useEffect(() => {
    window.history.pushState(null, "", window.location.href);

    const keepOnDashboard = () => window.history.go(1);
    window.addEventListener("popstate", keepOnDashboard);

    return () => window.removeEventListener("popstate", keepOnDashboard);
  }, []);





  return (
  <div>
    <AuthNavbar/>
    <main className="dashboard">
    <div className="dashboard-header">

    <h1>
      {isNewUser
        ? `Welcome to CrackInt, ${Name}! 🎉`
        : `Welcome back, ${Name} 👋`}
    </h1>

    <p>
        Ready to practice your next interview?
    </p>

</div>

    <div className="stats">

  <div className="card">
    <h3>Total Interviews</h3>
    <p>{totalInterviews}</p>
  </div>

  <div className="card">
    <h3>Completed Interviews</h3>
    <p>{completedInterviews}</p>
  </div>

  <div className="card">
    <h3>Average Score</h3>
    <p>{averageScore}%</p>
  </div>

</div>

    <Link to="/interview-setup" className="start-btn">
    New Interview
    </Link>

   

    <div className="recent-interviews">

    <h2>Recent Interviews</h2>

          {!isLoading && (interviews.length === 0 ? (
          <div className="recent-card">
              <p>No interviews yet.</p>
          </div>
      ) : (
         interviews.slice(0, 5).map((interview) => (
            <InterviewCard
                key={interview._id}
                interview={interview}
            />
        ))
      ))}

    </div>
    </main>
  </div>
);
}

export default Dashboard;
