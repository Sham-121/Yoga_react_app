import React from "react";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Left side: Logo + copyright */}
        <div style={styles.left}>
          <h2 style={styles.logo}>🧘 YogaPose</h2>
          <p>© {new Date().getFullYear()} YogaPose. All Rights Reserved</p>
          <div style={styles.social}>
            <a href="#" style={styles.icon}><FaFacebookF /></a>
            <a href="#" style={styles.icon}><FaLinkedinIn /></a>
            <a href="#" style={styles.icon}><FaYoutube /></a>
            <a href="#" style={styles.icon}><FaInstagram /></a>
          </div>
        </div>

        {/* Right side: Links */}
        <div style={styles.linksContainer}>
          <div style={styles.linkColumn}>
            <h4 style={styles.heading}>Who We Serve</h4>
            <a href="#">Healthcare</a>
            <a href="#">Fitness / Yoga</a>
            <a href="#">Insurance</a>
            <a href="#">Public Sector</a>
          </div>

          <div style={styles.linkColumn}>
            <h4 style={styles.heading}>About</h4>
            <a href="#">Why YogaPose</a>
            <a href="#">Careers</a>
            <a href="#">Contact Us</a>
          </div>

          <div style={styles.linkColumn}>
            <h4 style={styles.heading}>Resources</h4>
            <a href="#">Videos</a>
            <a href="#">Press & Media</a>
            <a href="#">FAQs</a>
          </div>

          <div style={styles.linkColumn}>
            <h4 style={styles.heading}>Legal</h4>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookies & Ads</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#111",
    color: "#fff",
    padding: "40px 80px",
    marginTop: "50px",
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  left: {
    flex: "1",
    minWidth: "200px",
  },
  logo: {
    fontSize: "22px",
    marginBottom: "10px",
    color: "#4CAF50",
  },
  social: {
    marginTop: "15px",
    display: "flex",
    gap: "15px",
  },
  icon: {
    color: "#fff",
    fontSize: "18px",
    transition: "color 0.3s",
    textDecoration: "none",
  },
  linksContainer: {
    display: "flex",
    gap: "50px",
    flexWrap: "wrap",
    flex: "3",
    justifyContent: "flex-end",
  },
  linkColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    minWidth: "150px",
  },
  heading: {
    color: "#4CAF50",
    marginBottom: "10px",
    fontSize: "16px",
    fontWeight: "600",
  },
};

export default Footer;
