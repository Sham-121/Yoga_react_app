import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Yoga Pose Detection App</h1>
      <p>
        This app demonstrates yoga pose detection. Watch the demo video or try it live using your camera.
      </p>

      {/* Demo video */}
      <video width="500" controls>
        <source src="/demo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <br />

      {/* Try now button */}
      <Link to="/demo" style={btnStyle}>
        Try Now
      </Link>
    </div>
  );
}

const btnStyle = {
  marginTop: "15px",
  display: "inline-block",
  background: "#007bff",
  color: "white",
  padding: "10px 15px",
  borderRadius: "5px",
  textDecoration: "none"
};

export default Home;
