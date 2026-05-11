import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@example.com");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectPath =
    location.state?.from?.pathname && location.state.from.pathname !== "/login"
      ? location.state.from.pathname
      : "/dashboard";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(email);
      navigate(redirectPath, { replace: true });
    } catch {
      setError("Login failed. Please check the API server and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="panel narrow">
      <p className="eyebrow">Login</p>
      <h1>Welcome back.</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>
        {error ? <p className="error-message">{error}</p> : null}
        <button className="button primary" type="submit">
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="muted">
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  );
}
