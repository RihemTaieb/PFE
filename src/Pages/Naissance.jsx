// src/Pages/Economie/PIB.jsx
import { useNavigate } from "react-router-dom";
import DemographieHeader from "./components/DemographieHeader";
export default function Naissances() {
  const navigate = useNavigate();

  const handleBack = () => {
    // Retour à la page précédente
    navigate(-1);
    // Si tu veux forcer un retour vers l'accueil, utilise plutôt :
    // navigate("/");
  };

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
            <DemographieHeader />
      
    

      <iframe
        src="https://app.powerbi.com/reportEmbed?reportId=16be3bed-4492-4f31-ad01-30866c3f7f64&autoAuth=true&embeddedDemo=true"
        style={{
          width: "100%",
          height: "calc(100% - 40px)", // on enlève la hauteur du bouton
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
