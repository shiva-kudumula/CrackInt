import "./AuthNavbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function AuthNavbar() {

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

    <div className="profile-container">

            <button
                className="profile"
                type="button"
                onClick={() => setShowProfile(!showProfile)}
            >
                {initials}
            </button>

            {showProfile && (
                <div className="profile-dropdown">
                    <p>{localStorage.getItem("email")||"not available"}</p>

                    <button type="button">
                        Log out
                    </button>
                </div>
            )}

        </div>

    </nav>
    );
}

export default AuthNavbar;