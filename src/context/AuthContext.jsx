import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/auth/me").then(r => setUser(r.data.user)).catch(() => setUser(null)).finally(() => setLoading(false)); }, []);
  const login = async data => { const r = await api.post("/auth/login", data); setUser(r.data.user); return r.data.user; };
  const signup = async data => { const r = await api.post("/auth/signup", data); setUser(r.data.user); return r.data.user; };
  const logout = async () => { try { await api.post("/auth/logout"); } finally { setUser(null); } };
  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
