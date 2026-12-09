import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { LoginPage, SignupPage } from "./pages/AuthPages";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import { AdminPage, AnalyticsPage, SettingsPage } from "./pages/OtherPages";
export default function App() {
  return <Routes>
    <Route element={<PublicLayout/>}><Route path="/login" element={<LoginPage/>}/><Route path="/signup" element={<SignupPage/>}/></Route>
    <Route path="/" element={<ProtectedRoute><AppLayout/></ProtectedRoute>}>
      <Route index element={<Navigate to="/tasks" replace/>}/>
      <Route path="tasks" element={<TasksPage/>}/>
      <Route path="tasks/:id" element={<TaskDetailPage/>}/>
      <Route path="analytics" element={<AnalyticsPage/>}/>
      <Route path="settings" element={<SettingsPage/>}/>
      <Route path="admin" element={<ProtectedRoute admin><AdminPage/></ProtectedRoute>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
