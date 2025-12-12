import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        {role === "user" && (
          <>
            <Link to="/dashboard/user" className="hover:underline">Mes rendez-vous</Link>
            <Link to="/dashboard/user/create" className="hover:underline">Créer un rendez-vous</Link>
          </>
        )}
        {role === "admin" && (
          <>
            <Link to="/dashboard/admin" className="hover:underline">Tous les rendez-vous</Link>
            {/* <Link to="/dashboard/admin" className="hover:underline">Utilisateurs</Link> */}
          </>
        )}
      </div>

      <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
        Déconnexion
      </button>
    </nav>
  );
}
