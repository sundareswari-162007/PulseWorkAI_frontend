import { createContext, useContext, useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/auth/me")
      .then(r => setUser(r.data.user))
      .catch(err => {
        if (err?.response?.status === 401) setAuthToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (endpoint, data) => {
    const r = await api.post(endpoint, data);
    if (r.data.token) setAuthToken(r.data.token);
    setUser(r.data.user);
    return r.data.user;
  };

  const login = data => authenticate("/auth/login", data);
  const signup = data => authenticate("/auth/signup", data);
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setAuthToken(null);
      setUser(null);
    }
  };

  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
