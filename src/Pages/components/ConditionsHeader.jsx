// src/components/ConditionsHeader.jsx
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

const CONDITIONS_ROUTES = [
  {
    label: "Éducation",
    value: "/conditions-de-vie/education",
  },
  {
    label: "Culture",
    value: "/conditions-de-vie/culture",
  },
  {
    label: "Santé",
    value: "/conditions-de-vie/sante",
  },
];

export default function ConditionsHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const current =
    CONDITIONS_ROUTES.find((opt) => location.pathname.startsWith(opt.value)) ??
    CONDITIONS_ROUTES[0];

  const handleSelect = (value) => {
    navigate(value);
    setOpen(false);
  };

  return (
    <div
      style={{
        marginBottom: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <div style={{ fontSize: "14px", color: "#6a9ba4ff" }}>
        <Link to="/" style={{ color: "#044c4eff", textDecoration: "none" }}>
          Accueil
        </Link>{" "}
        <span>›</span>{" "}
        <span style={{ fontWeight: 600, color: "#374f51ff" }}>
          Conditions de vie – Société
        </span>
      </div>

      <div style={{ position: "relative", minWidth: "280px" }}>
        <div
          onClick={() => setOpen(!open)}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #0b6159ff",
            fontSize: "15px",
            backgroundColor: "#ffffffff",
            color: "#0e5757ff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <span>{current.label}</span>
          <span style={{ marginLeft: "8px" }}>{open ? "▲" : "▼"}</span>
        </div>

        {open && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              marginTop: "4px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              zIndex: 10,
              overflow: "hidden",
            }}
          >
            {CONDITIONS_ROUTES.map((opt) => {
              const isActive = opt.value === current.value;
              return (
                <div
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  style={{
                    padding: "10px 14px",
                    fontSize: "14px",
                    cursor: "pointer",
                    backgroundColor: isActive ? "#116159ff" : "#ffffff",
                    color: isActive ? "#ffffff" : "#333333",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive)
                      e.currentTarget.style.backgroundColor = "#e0f7f5";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive)
                      e.currentTarget.style.backgroundColor = "#ffffff";
                  }}
                >
                  {opt.label}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
