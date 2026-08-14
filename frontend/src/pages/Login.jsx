import { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post("https://crackint.onrender.com/login", { email, password });
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("name", response.data.name);
    localStorage.setItem("email", response.data.email);

    const token = localStorage.getItem("token");
    

      await axios.get("https://crackint.onrender.com/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.response?.data || "Unable to sign in. Please check your details.");
    } finally {
      setIsLoading(false);
    }
}
  return (
    <div className="login-container">
        <form className="login-form" onSubmit={(handleLogin)}>
      <h1>Welcome Back</h1>

      
        <label htmlFor="email">Email:</label>
      
        <br />
        <input 
          id="email"
          type="email" 
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <br />
        <br />

        <label htmlFor="password">Password:</label>
        <br />
        <input 
          id="password"
          type="password" 
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <br />
        <br />

        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={isLoading}>{isLoading ? "Signing in…" : "Login"}</button>

        <p className="signup-text">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
        </p>
      </form>
      </div>
    
  );
}

export default Login;
