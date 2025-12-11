// src/Pages/Travail/Chomage.jsx
import ConditionsHeader from "./components/ConditionsHeader";
export default function Culture() {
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
      <ConditionsHeader />
       <iframe
        title="Culture - Tunisie"
        src="https://app.powerbi.com/reportEmbed?reportId=1fb22b80-079b-4117-972f-74642301ecbd&autoAuth=true&embeddedDemo=true" 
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
