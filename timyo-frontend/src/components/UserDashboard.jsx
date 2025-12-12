import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import axios from "../axios";

export default function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get("/api/appointments");
        setAppointments(res.data);
      } catch (err) {
        console.error("Erreur fetch appointments :", err);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div>
      <Navbar role="user" />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Mes rendez-vous</h1>
        {appointments.length === 0 ? (
          <p>Aucun rendez-vous.</p>
        ) : (
          <ul>
            {appointments.map((appt) => (
              <li key={appt.id} className="border p-2 mb-2 rounded">
                {appt.date} à {appt.time} - Statut: {appt.status}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
