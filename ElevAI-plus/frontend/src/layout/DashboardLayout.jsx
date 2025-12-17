import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DashboardLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const sidebarWidth = isOpen ? 240 : 70;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <div
        style={{
          width: sidebarWidth,
          transition: "width 0.3s ease",
          background: "#0b1320",
        }}
      >
        <Sidebar isOpen={isOpen} />
      </div>

      {/* MAIN AREA */}
      <div style={{ flex: 1, background: "#f6f8fb" }}>
        {/* TOPBAR */}
        <Topbar toggleSidebar={() => setIsOpen(!isOpen)} />

        {/* CONTENT */}
        <div
          style={{
            padding: "30px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
