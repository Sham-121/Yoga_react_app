import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Yoga Pose Detection App</p>
    </footer>
  );
}

const styles = {
  footer: { textAlign: "center", padding: "15px", background: "#f1f1f1" }
};

export default Footer;
