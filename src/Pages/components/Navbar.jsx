function Navbar() {
  const styles = {
    nav: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#fff",
      padding: "10px 30px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      position: "fixed", // barre vraiment fixe
      top: 0,
      left: 0,
      width: "100%",      // pour prendre toute la largeur
      zIndex: 1000,
    },
    logo: {
      display: "flex",
      alignItems: "center",
    },
    logoImg: {
      height: "100px",
    },
    title: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#333",
    },
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <img src="/icons/logo.jpg" alt="Logo société" style={styles.logoImg} />
      </div>
    </nav>
  );
}

export default Navbar;
