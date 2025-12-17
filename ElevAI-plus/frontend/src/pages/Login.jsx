import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    const url = isRegister
      ? "http://127.0.0.1:8000/users/register"
      : "http://127.0.0.1:8000/users/login";

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.detail || "Erreur");
      return;
    }

    localStorage.setItem("user_id", data.id);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div style={container}>
      <div style={card}>
        <img src={logo} alt="ElevAI" style={logoStyle} />

        <h2 style={{ marginBottom: 20 }}>
          {isRegister ? "Créer un compte" : "Connexion"}
        </h2>

        <input
          name="email"
          placeholder="Adresse email"
          style={input}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          style={input}
          onChange={handleChange}
        />

        {isRegister && (
          <>
            <input name="age" placeholder="Âge" style={input} onChange={handleChange} />
            <input name="sexe" placeholder="Sexe" style={input} onChange={handleChange} />
            <input name="taille" placeholder="Taille (cm)" style={input} onChange={handleChange} />
            <input name="poids" placeholder="Poids (kg)" style={input} onChange={handleChange} />
          </>
        )}

        <button style={button} onClick={submit}>
          {isRegister ? "Créer le compte" : "Se connecter"}
        </button>

        <p
          style={toggle}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Déjà un compte ? Se connecter"
            : "Pas encore de compte ? Créer un compte"}
        </p>
      </div>
    </div>
  );
}

/* ---- Styles JS ---- */

const container = {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const card = {
  background: "#fff",
  padding: "40px",
  borderRadius: "16px",
  width: "380px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
  textAlign: "center",
};

const logoStyle = {
  width: "90px",
  marginBottom: "20px",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
};

const button = {
  width: "100%",
  padding: "14px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: "12px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

const toggle = {
  marginTop: "15px",
  fontSize: "14px",
  color: "#4f46e5",
  cursor: "pointer",
};
