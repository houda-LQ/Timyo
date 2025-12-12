import { useState } from "react";
import axios from "../axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.get("/sanctum/csrf-cookie");

      const res = await axios.post("/api/register", form);

      toast.success("Inscription réussie ");

      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard/user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Erreur");
    }
  };

  return (
    <form className="bg-white p-8 rounded shadow w-96" onSubmit={handleRegister}>
      <h2 className="text-xl font-bold mb-4">Créer un compte</h2>

      <input
        type="text"
        name="name"
        placeholder="Nom"
        onChange={handleChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="password"
        name="password"
        placeholder="Mot de passe"
        onChange={handleChange}
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="password"
        name="password_confirmation"
        placeholder="Confirmer mot de passe"
        onChange={handleChange}
        className="w-full p-2 mb-4 border rounded"
      />

      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">
        S'inscrire
      </button>
    </form>
  );
}
