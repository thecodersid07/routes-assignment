import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Dashboard() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <section className="panel">
      <p className="eyebrow">Dashboard</p>
      <h1>Protected dashboard</h1>
      <p>
        You are logged in as <strong>{user.email}</strong>. Refreshing the page
        keeps this session because it is stored in localStorage.
      </p>
      <button className="button danger" onClick={handleLogout} type="button">
        Logout
      </button>
    </section>
  );
}
