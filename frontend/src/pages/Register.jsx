import "./Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setIsLoading(true);
    try {
      await axios.post("https://crackint.onrender.com/register", { name, email, password });
      const response = await axios.post("https://crackint.onrender.com/login", { email, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("name", response.data.name);
      localStorage.setItem("email", response.data.email);
      navigate("/dashboard", { replace: true, state: { isNewUser: true } });
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.response?.data || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h1>Create Account</h1>
        <label htmlFor="name">Full Name</label><br />
        <input id="name" type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
        <label htmlFor="email">Email</label><br />
        <input id="email" type="email" name="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="password">Password</label><br />
        <input id="password" type="password" name="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <label htmlFor="confirmPassword">Confirm Password</label><br />
        <input id="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={isLoading}>{isLoading ? "Creating account…" : "Sign Up"}</button>
        <p className="login-text">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;
