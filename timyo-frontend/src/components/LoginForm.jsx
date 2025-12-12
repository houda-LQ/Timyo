import { useState } from "react";
import axios from "../axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    await axios.get("/sanctum/csrf-cookie");

    const res = await axios.post("/api/login", { email, password });

    toast.success("Connexion réussie");

    localStorage.setItem("user", JSON.stringify(res.data.user));

    if (res.data.user.role === "admin") {
      navigate("/dashboard/admin");
    } else {
      navigate("/dashboard/user");
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Erreur de connexion");
  }
};


  return (
    <form className="bg-white p-8 rounded shadow w-96" onSubmit={handleLogin}>
      <h2 className="text-xl font-bold mb-4">Connexion</h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 mb-3 border rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Mot de passe"
        className="w-full p-2 mb-4 border rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Se connecter
      </button>
    </form>
  );
}
