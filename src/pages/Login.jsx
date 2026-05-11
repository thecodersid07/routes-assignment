import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@example.com");

  const redirectPath =
    location.state?.from?.pathname && location.state.from.pathname !== "/login"
      ? location.state.from.pathname
      : "/dashboard";

  const handleSubmit = (event) => {
    event.preventDefault();
    login(email);
    navigate(redirectPath, { replace: true });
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
        <button className="button primary" type="submit">
          Login
        </button>
      </form>
      <p className="muted">
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  );
}
