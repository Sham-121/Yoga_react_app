import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      {/* Logo on left */}
      <div style={styles.logo}>
        <Link to="/" style={styles.logoLink}>
          🧘 YogaPose
        </Link>
      </div>

      {/* Nav links in middle */}
      <nav style={styles.nav}>
        <Link to="/" style={styles.navLink}>Home</Link>
        <Link to="/about" style={styles.navLink}>About Us</Link>
        <Link to="/how" style={styles.navLink}>How to Use</Link>
      </nav>

      {/* Try Now button on right */}
      <div>
        <Link to="/demo" style={styles.tryBtn}>Try Now</Link>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 50px",
    background: "linear-gradient(to right, #f9f9f9, #eef7f2)",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontWeight: "bold",
    fontSize: "22px",
    color: "#2c3e50",
  },
  logoLink: {
    textDecoration: "none",
    color: "inherit",
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  navLink: {
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    color: "#2c3e50",
    transition: "color 0.3s",
  },
  tryBtn: {
    background: "#4CAF50",
    color: "white",
    padding: "10px 18px",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "15px",
    transition: "all 0.3s ease",
  },
};

// Add hover effects with inline styles
styles.navLink[":hover"] = { color: "#4CAF50" };
styles.tryBtn[":hover"] = { background: "#43a047" };

export default Header;
