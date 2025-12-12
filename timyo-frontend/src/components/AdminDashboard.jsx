import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import axios from "../axios";
import { toast } from "react-toastify";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const resAppointments = await axios.get("/api/admin/appointments");
      setAppointments(resAppointments.data);

      const resUsers = await axios.get("/api/admin/users");
      setUsers(resUsers.data);
    } catch (err) {
      console.error("Erreur fetch admin :", err);
    }
  };

  // Fonction pour changer le statut d'un rendez-vous
  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(`/api/admin/appointments/${id}/status`, { status });
      toast.success(`Rendez-vous ${status}`);
      fetchData(); // rafraîchir la liste
    } catch (err) {
      toast.error("Erreur lors de la mise à jour du rendez-vous");
      console.error(err);
    }
  };

  return (
    <div>
      <Navbar role="admin" />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Dashboard Admin</h1>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Tous les rendez-vous</h2>
          {appointments.length === 0 ? (
            <p>Aucun rendez-vous.</p>
          ) : (
            <ul>
              {appointments.map((appt) => (
                <li key={appt.id} className="border p-2 mb-2 rounded flex justify-between items-center">
                  <span>
                    {appt.date} à {appt.time} - {appt.user?.name} - Statut: {appt.status}
                  </span>
                  <div className="flex gap-2">
                    {appt.status === "pending" && (
                      <>
                        <button
                          className="bg-green-500 px-2 py-1 rounded text-white"
                          onClick={() => handleStatusChange(appt.id, "approved")}
                        >
                          Approuver
                        </button>
                        <button
                          className="bg-red-500 px-2 py-1 rounded text-white"
                          onClick={() => handleStatusChange(appt.id, "rejected")}
                        >
                          Refuser
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

       
      </div>
    </div>
  );
}
