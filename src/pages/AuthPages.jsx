import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
function AuthForm({ mode }) {
  const signupMode = mode === "signup"; const { login, signup } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "" }); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) { e.preventDefault(); setError(""); setBusy(true); try { if (signupMode) await signup(form); else await login({ email: form.email, password: form.password }); navigate(location.state?.from?.pathname || "/tasks", { replace: true }); } catch (err) { setError(err.response?.data?.message || (signupMode ? "Unable to create account" : "Invalid email or password")); } finally { setBusy(false); } }
  return <section className="auth-card"><div className="logo-mark">✦</div><p className="eyebrow">YOUR TEAM WORKSPACE</p><h1>{signupMode ? "Create your workspace" : "Welcome back"}</h1><p className="muted">{signupMode ? "Bring your team's work into focus." : "Log in to continue your work."}</p>{error && <div className="error-banner">{error}</div>}<form onSubmit={submit}>{signupMode && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required /></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required /></label><label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 6 characters" minLength="6" required /></label><button className="primary full" disabled={busy}>{busy ? "Please wait..." : signupMode ? "Create account" : "Log in"}</button></form><p className="auth-switch">{signupMode ? "Already have an account?" : "New here?"} <Link to={signupMode ? "/login" : "/signup"}>{signupMode ? "Log in" : "Create a workspace"}</Link></p></section>;
}
export function LoginPage() { return <AuthForm mode="login"/>; }
export function SignupPage() { return <AuthForm mode="signup"/>; }
