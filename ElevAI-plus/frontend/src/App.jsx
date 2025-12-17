import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEntry from "./pages/AddEntry";
import Analysis from "./pages/analysis"; 
import History from "./pages/History";
import Recommendations from "./pages/Recommendations";


// Vérification simple d’authentification
const isAuthenticated = () => {
  return localStorage.getItem("user_id") !== null;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Page Login / Register */}
        <Route path="/" element={<Login />} />

        {/* Dashboard protégé */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated() ? <Dashboard /> : <Navigate to="/" replace />
          }
        />

        {/* Ajout de données protégé */}
        <Route
          path="/add"
          element={
            isAuthenticated() ? <AddEntry /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/analysis"
          element={isAuthenticated() ? <Analysis /> : <Navigate to="/" replace />}
        />
        <Route 
          path="/history" element={
            isAuthenticated() ? <History /> : <Navigate to="/" replace />
          }
   />

        {/* Redirection par défaut */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated() ? "/dashboard" : "/"} />}
        />

<Route
  path="/recommend"
  element={
    isAuthenticated() ? <Recommendations /> : <Navigate to="/" replace />
  }
/>
      </Routes>
    </BrowserRouter>
  );
}
