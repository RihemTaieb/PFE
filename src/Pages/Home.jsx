import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [openCard, setOpenCard] = useState(null); // pour savoir quel card est ouvert

  const styles = {
    container: {
      textAlign: "center",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      backgroundImage: "url('/images/background.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
    },
    title: { marginBottom: "40px", fontSize: "26px", color: "#7b7979ff" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
      maxWidth: "900px",
      margin: "0 auto",
    },
    card: (isOpen) => ({
      background: isOpen ? "#83c5be" : "#fff",
      color: isOpen ? "#fff" : "#333",
      borderRadius: "12px",
      padding: "20px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      textDecoration: "none",
      fontWeight: "500",
      fontSize: "16px",
      cursor: "pointer",
      flexDirection: "column",
      transition: "all 0.3s ease",
      transform: isOpen ? "translateY(-10px)" : "translateY(0)",
    }),
    label: {
      fontSize: "17px",
    },
    icon: (isOpen) => ({
      width: "30px",
      height: "30px",
      backgroundColor: isOpen ? "#e29578" : "#006d77",
      borderRadius: "50%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      fontSize: "22px",
      fontWeight: "bold",
      marginTop: "20px",
      transition: "all 0.3s ease",
      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
    }),
    dropdown: {
      marginTop: "15px",
      background: "#f9f9f9",
      borderRadius: "8px",
      width: "100%",
      textAlign: "left",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      overflow: "hidden",
    },
    dropdownItem: {
      padding: "10px 14px",
      cursor: "pointer",
      textDecoration: "none",
      color: "#333",
      display: "block",
      borderBottom: "1px solid #eee",
      fontSize: "14px",
    },
  };

  const cards = [
    {
      label: "Démographie",
      options: [
        { label: "Population", to: "/demographie/population" },
        { label: "Naissances", to: "/demographie/naissances" },
        { label: "Décès", to: "/demographie/deces" },
      ],
    },
    {
      label: "Marché du travail – Salaires",
      options: [{ label: "Chômage", to: "/travail/chomage" }],
    },
    {
      label: "Économie",
      options: [
        { label: "Économie générale", to: "/economie/economie-generale" },
      ],
    },
    {
      label: "Secteur d'activité",
      options: [
        { label: "Agriculture", to: "/activite/agriculture" },
        { label: "Tourisme", to: "/activite/tourisme" },
      ],
    },
    {
      label: "Conditions de vie – Société",
      options: [
        {
          label: "Éducation",
          to: "/conditions-de-vie/education",
        },
        { label: "Culture", to: "/conditions-de-vie/culture" },
        { label: "Santé", to: "/conditions-de-vie/sante" },
      ],
    },
  ];

  const handleToggle = (index) => {
    setOpenCard(openCard === index ? null : index);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Tableau de bord socio-économique tunisien</h1>

      <div style={styles.grid}>
        {cards.map((card, index) => {
          const isOpen = openCard === index;
          return (
            <div
              key={index}
              style={styles.card(isOpen)}
              onClick={() => handleToggle(index)}
              role="button"
              aria-expanded={isOpen}
            >
              <span style={styles.label}>{card.label}</span>
              <div style={styles.icon(isOpen)}>{isOpen ? "↑" : "↓"}</div>

              {isOpen && (
                <div style={styles.dropdown} onClick={(e) => e.stopPropagation()}>
                  {card.options.map((opt, idx) => (
                    <Link key={idx} to={opt.to} style={styles.dropdownItem}>
                      {opt.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
