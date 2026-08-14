import "./AuthNavbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useState,useEffect,useRef } from "react";

function AuthNavbar() {
    const navigate = useNavigate();
    const profileRef = useRef(null);

    const [showProfile, setShowProfile] = useState(false);

    const userName = localStorage.getItem("name");

    const initials = userName
        ? userName
            .trim()
            .split(" ")
            .slice(0, 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()
        : "U";

        useEffect(() => {
            function handleClickOutside(event) {
                if (profileRef.current && !profileRef.current.contains(event.target)) {
                    setShowProfile(false);
                }
            }

            document.addEventListener("mousedown", handleClickOutside);

            return () => {
                document.removeEventListener("mousedown", handleClickOutside);
            };
        }, []);

    return (
        <nav className="auth-navbar">

    <div className="logo">
        CrackInt
    </div>

    <div className="nav-links">

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/interview-setup">New Interview</Link>

        <Link to="/resume">Resume</Link>

        <Link to="/history">History</Link>

    </div>

    

    <div className="profile-container" ref={profileRef}>

            <button
                className="profile"
                type="button"
                onClick={() => setShowProfile(!showProfile)}
            >
                {initials}
            </button>

            {showProfile && (
                <div className="profile-dropdown">
                    <p>{localStorage.getItem("email")}</p>

                    <button
                        type="button"
                        onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("name");
                            localStorage.removeItem("email");

                            navigate("/");
                        }}
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>

                        <span>Log out</span>
                    </button>
                </div>
            )}

        </div>

    </nav>
    );
}

export default AuthNavbar;