// src/Pages/Demographie/Population.jsx
import DemographieHeader from "./components/DemographieHeader";
export default function Population() {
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
      {/* Fil d'Ariane + select */}
      <DemographieHeader />

      {/* Ton graphique Power BI */}
      <iframe
        title="Population - Tunisie"
        src="https://app.powerbi.com/reportEmbed?reportId=18ea190d-29fb-4b23-96ff-6fea0af7decc&autoAuth=true&embeddedDemo=true" 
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
