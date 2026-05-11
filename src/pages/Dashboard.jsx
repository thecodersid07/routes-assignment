import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import api from "../services/api.js";

export default function Dashboard() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [profileMessage, setProfileMessage] = useState("");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const { data } = await api.get("/profile");

        if (isMounted) {
          setProfileMessage(data.message);
        }
      } catch {
        if (isMounted) {
          setApiError("Could not load the protected profile request.");
        }
      }
    }

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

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
      {profileMessage ? <p className="success-message">{profileMessage}</p> : null}
      {apiError ? <p className="error-message">{apiError}</p> : null}
      <button className="button danger" onClick={handleLogout} type="button">
        Logout
      </button>
    </section>
  );
}
