import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/LoginForm";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import CreateAppointment from "./components/CreateAppointment"; 

export default function App() {
  const storedUser = localStorage.getItem("user");
  const user =
    storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      {/* Dashboard User */}
      <Route
        path="/dashboard/user"
        element={
          user && user.role === "user" ? (
            <UserDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* CREATE appointment */}
      <Route
        path="/dashboard/user/create"
        element={
          user && user.role === "user" ? (
            <CreateAppointment />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* Dashboard Admin */}
      <Route
        path="/dashboard/admin"
        element={
          user && user.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}
