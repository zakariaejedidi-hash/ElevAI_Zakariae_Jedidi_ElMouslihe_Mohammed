import React from "react";
import DashboardLayout from "../layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

export default function AddEntry() {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const userId = localStorage.getItem("user_id");
    if (!userId) {
      alert("Session expirée, veuillez vous reconnecter.");
      navigate("/");
      return;
    }

    const f = e.target;

    const payload = {
      user_id: Number(userId),
      date: f.date.value,
      sommeil_h: Number(f.sommeil.value),
      pas: Number(f.pas.value),
      sport_min: Number(f.sport.value),
      calories: Number(f.calories.value),
      humeur_0_5: Number(f.humeur.value),
      stress_0_5: Number(f.stress.value),
      fc_repos: Number(f.fc.value),
    };

    const res = await fetch("http://127.0.0.1:8000/data/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      alert("Erreur lors de l'enregistrement");
      return;
    }

    const result = await res.json();
    alert("Score bien-être : " + result.score);

    navigate("/dashboard");
  }

  return (
    <DashboardLayout>
      <div style={cardStyle}>
        <h2>Saisie quotidienne</h2>

        <form onSubmit={handleSubmit}>
          <div style={gridStyle}>
            <Field label="Date">
              <input name="date" type="date" required />
            </Field>

            <Field label="Sommeil (heures)">
              <input name="sommeil" type="number" step="0.1" required />
            </Field>

            <Field label="Pas">
              <input name="pas" type="number" required />
            </Field>

            <Field label="Sport (minutes)">
              <input name="sport" type="number" required />
            </Field>

            <Field label="Calories">
              <input name="calories" type="number" required />
            </Field>

            <Field label="Humeur (0–5)">
              <input name="humeur" type="number" min="0" max="5" required />
            </Field>

            <Field label="Stress (0–5)">
              <input name="stress" type="number" min="0" max="5" required />
            </Field>

            <Field label="Fréquence cardiaque repos">
              <input name="fc" type="number" required />
            </Field>
          </div>

          <button style={btnStyle}>Enregistrer la journée</button>
        </form>
      </div>
    </DashboardLayout>
  );
}

/* ---- Styles ---- */

const cardStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "14px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
};

const btnStyle = {
  marginTop: "30px",
  width: "100%",
  padding: "14px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
};

function Field({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label>{label}</label>
      {React.cloneElement(children, {
        style: {
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
        },
      })}
    </div>
  );
}
