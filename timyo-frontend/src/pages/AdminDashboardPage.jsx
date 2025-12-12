// src/components/AdminDashboard.jsx
import Navbar from "./Navbar";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar role="admin" />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Dashboard Admin</h1>
        {/* Ici tu peux afficher les rendez-vous et les utilisateurs via axios */}
      </div>
    </div>
  );
}
