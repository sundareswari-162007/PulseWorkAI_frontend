import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Search, LayoutDashboard, ChartNoAxesColumn, Settings, Shield, LogOut, CircleUserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import SystemBanner from "../components/SystemBanner";
export default function AppLayout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  async function signOut() { await logout(); navigate("/login"); }
  return <><SystemBanner /><header className="topbar"><div className="brand">✦ PulseWorks</div><div className="searchbox"><Search size={17}/><input placeholder="Search tasks..." onChange={e => window.dispatchEvent(new CustomEvent("workspace-search", { detail: e.target.value }))}/></div><div className="profile"><CircleUserRound size={20}/><span>{user?.name}</span><small>{user?.role}</small><button className="icon-btn" onClick={signOut} title="Log out"><LogOut size={18}/></button></div></header><div className="app-shell"><aside className="sidebar"><div className="side-label">WORKSPACE</div><NavLink to="/tasks"><LayoutDashboard size={18}/>Tasks</NavLink><NavLink to="/analytics"><ChartNoAxesColumn size={18}/>Analytics</NavLink><NavLink to="/settings"><Settings size={18}/>Settings</NavLink>{user?.role === "admin" && <NavLink to="/admin"><Shield size={18}/>Admin</NavLink>}<div className="side-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div><b>{user?.name}</b><small>{user?.email}</small></div></div></aside><main className="main-content"><Outlet /></main></div></>;
}
