import { Outlet } from "react-router-dom";
import SystemBanner from "../components/SystemBanner";
export default function PublicLayout() { return <><SystemBanner /><main className="auth-shell"><Outlet /></main></>; }
