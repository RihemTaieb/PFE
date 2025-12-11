// src/Pages/Travail/Chomage.jsx
import TravailHeader from "./components/TravailHeader";
export default function Chomage() {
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
      <TravailHeader />
       <iframe
        title="Chômage - Tunisie"
        src="https://app.powerbi.com/reportEmbed?reportId=454e22e1-f402-4966-be2c-259f2a3023d6&autoAuth=true&embeddedDemo=true" 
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
