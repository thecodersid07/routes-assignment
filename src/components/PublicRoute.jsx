import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function PublicRoute({ children }) {
  const { loading, user } = useAuth();

  if (loading) {
    return <p className="status-message">Checking authentication...</p>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
