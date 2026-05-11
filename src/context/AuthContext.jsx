import { useEffect, useMemo, useState } from "react";
import api from "../services/api.js";
import { AuthContext } from "./auth-context.js";

const USER_STORAGE_KEY = "routes-auth-user";
const TOKEN_STORAGE_KEY = "routes-auth-token";

function getStoredUser() {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY) || localStorage.getItem("token");
  const storedUser = localStorage.getItem(USER_STORAGE_KEY);

  if (!token || !storedUser) {
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

function storeAuthData({ token, user }) {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem("token", token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function clearAuthData() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem("token");
  localStorage.removeItem("authToken");
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(() => {
      if (!isMounted) {
        return;
      }

      setUser(getStoredUser());
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (email = "demo@example.com") => {
    const { data } = await api.post("/auth/login", { email });
    storeAuthData(data);
    setUser(data.user);
  };

  const register = async (email) => {
    const { data } = await api.post("/auth/register", { email });
    storeAuthData(data);
    setUser(data.user);
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
      register,
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
