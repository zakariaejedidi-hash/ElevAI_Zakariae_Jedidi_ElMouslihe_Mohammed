import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    navigate("/", { replace: true });
  };

  return (
    <div
      style={{
        height: "100%",
        background: "#0f172a", // 🔵 bleu nuit
        color: "#e5e7eb",
        padding: "20px 10px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo + Nom */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: isOpen ? "flex-start" : "center",
          gap: "10px",
          marginBottom: "40px",
          paddingLeft: isOpen ? "12px" : "0",
        }}
      >
        <img
          src={logo}
          alt="ElevAI"
          style={{ width: "36px", height: "36px" }}
        />

        {isOpen && (
          <span style={{ fontSize: "20px", fontWeight: 600 }}>
            ElevAI
          </span>
        )}
      </div>

      {/* Menu */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          paddingLeft: isOpen ? "12px" : "0",
          flexGrow: 1,
        }}
      >
        <SidebarLink to="/dashboard" icon="📊" label="Dashboard" isOpen={isOpen} />
        <SidebarLink to="/add" icon="✍️" label="Saisie quotidienne" isOpen={isOpen} />
        <SidebarLink to="/analysis" icon="📈" label="Analyse" isOpen={isOpen} />
        <SidebarLink to="/recommend" icon="🤖" label="Recommandations" isOpen={isOpen} />
        <SidebarLink to="/history" icon="📅" label="Historique" isOpen={isOpen} />

        {/* Déconnexion = option du menu */}
        <SidebarAction
          icon="🚪"
          label="Déconnexion"
          isOpen={isOpen}
          onClick={handleLogout}
          danger
        />
      </nav>
    </div>
  );
}

/* ---- Lien classique ---- */
function SidebarLink({ to, icon, label, isOpen }) {
  return (
    <Link
      to={to}
      style={linkStyle(isOpen)}
      onMouseOver={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
      onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <span style={{ fontSize: "18px" }}>{icon}</span>
      {isOpen && <span>{label}</span>}
    </Link>
  );
}

/* ---- Action (Déconnexion) ---- */
function SidebarAction({ icon, label, isOpen, onClick, danger }) {
  return (
    <div
      onClick={onClick}
      style={{
        ...linkStyle(isOpen),
        color: danger ? "#fca5a5" : "#e5e7eb",
        cursor: "pointer",
      }}
      onMouseOver={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
      onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <span style={{ fontSize: "18px" }}>{icon}</span>
      {isOpen && <span>{label}</span>}
    </div>
  );
}

/* ---- Style commun ---- */
const linkStyle = (isOpen) => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "10px 12px",
  borderRadius: "10px",
  textDecoration: "none",
  fontSize: "15px",
  justifyContent: isOpen ? "flex-start" : "center",
});
