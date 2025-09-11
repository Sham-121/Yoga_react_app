import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      {/* Logo on left */}
      <div style={styles.logo}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          🧘 YogaPose
        </Link>
      </div>

      {/* Nav links in middle */}
      <nav style={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/how">How to Use</Link>
      </nav>

      {/* Try Now button on right */}
      <div>
        <Link to="/demo" style={styles.tryBtn}>Try Now</Link>
      </div>
    </header>
  );
}

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px", background: "#f8f9fa" },
  logo: { fontWeight: "bold", fontSize: "20px" },
  nav: { display: "flex", gap: "15px" },
  tryBtn: { background: "#007bff", color: "white", padding: "8px 12px", borderRadius: "5px", textDecoration: "none" }
};

export default Header;
