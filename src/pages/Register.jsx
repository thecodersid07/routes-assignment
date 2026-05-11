import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await register(email);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Registration failed. Please check the API server and try again.");
    } finally {
      setIsSubmitting(false);
    }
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
        {error ? <p className="error-message">{error}</p> : null}
        <button className="button primary" type="submit">
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
      <p className="muted">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}
