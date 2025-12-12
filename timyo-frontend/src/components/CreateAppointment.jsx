import { useState } from "react";
import axios from "../axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function CreateAppointment() {
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!date || !time) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    try {
      await axios.get("/sanctum/csrf-cookie");

      await axios.post(
        "/api/appointments",
        {
          date,
          time,
        },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );

      toast.success("Rendez-vous créé avec succès");
      navigate("/dashboard/user"); 
    } catch (err) {
      toast.error(err.response?.data?.message || "Erreur lors de la création");
    }
  };

  return (
    
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Créer un rendez-vous</h1>

      <form onSubmit={handleSubmit} className="bg-white shadow p-6 rounded">
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Date :</label>
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Heure :</label>
          <input
            type="time"
            className="w-full border p-2 rounded"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>

        <button
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          type="submit"
        >
          Créer
        </button>
      </form>
    </div>
  );
}
