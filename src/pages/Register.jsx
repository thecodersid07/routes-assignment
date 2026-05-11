import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    login(email);
    navigate("/dashboard", { replace: true });
  };

  return (
    <section className="panel narrow">
      <p className="eyebrow">Register</p>
      <h1>Create an account.</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
        </label>
        <button className="button primary" type="submit">
          Register
        </button>
      </form>
      <p className="muted">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}
