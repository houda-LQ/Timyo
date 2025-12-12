// src/components/UserDashboard.jsx
import Navbar from "./Navbar";

export default function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar role="user" />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Mes rendez-vous</h1>
        {/* Ici tu peux afficher la liste de rdv via useEffect + axios */}
      </div>
    </div>
  );
}
