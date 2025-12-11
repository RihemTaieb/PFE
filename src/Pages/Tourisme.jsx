// src/Pages/Travail/Chomage.jsx
import ActiviteHeader from "./components/ActiviteHeader";
export default function Économiegénérale() {
  return (
    <main
      style={{
        width: "100%",
        height: "100vh",
        padding: "20px",
        boxSizing: "border-box",
        backgroundColor: "#f5f5f5",
      }}
    >
      <ActiviteHeader />
      <iframe
        title="tourisme - Tunisie"
        src="https://app.powerbi.com/reportEmbed?reportId=783b43ad-3747-49ea-a088-79c5a9205975&autoAuth=true&embeddedDemo=true"
        style={{
          width: "100%",
          height: "calc(100% - 70px)", // laisse de la place pour le header
          border: "none",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
        frameBorder="0"
        allowFullScreen
      />
    </main>
  );
}
