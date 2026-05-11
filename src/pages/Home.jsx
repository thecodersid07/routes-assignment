import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Home() {
  const { user } = useAuth();

  return (
    <section className="panel">
      <p className="eyebrow">React Router Auth</p>
      <h1>Simple protected and public routes.</h1>
      <p>
        This app uses localStorage-backed authentication to demonstrate route
        protection with React Router.
      </p>
      <div className="actions">
        {user ? (
          <Link className="button primary" to="/dashboard">
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link className="button primary" to="/login">
              Login
            </Link>
            <Link className="button secondary" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
