import React, { useEffect, useRef, useState } from "react";

function Demo() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [pose, setPose] = useState("");

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }
    startCamera();
  }, []);

  // Capture frames every second and send to backend
  useEffect(() => {
    const interval = setInterval(async () => {
      if (!videoRef.current || !canvasRef.current) return;

      const ctx = canvasRef.current.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);

      canvasRef.current.toBlob(async (blob) => {
        const formData = new FormData();
        formData.append("file", blob, "frame.jpg");

        try {
          const res = await fetch("http://127.0.0.1:8000/predict/", {
            method: "POST",
            body: formData,
          });
          const data = await res.json();

          if (data.detections.length > 0) {
            setPose(data.detections[0].label); // first pose detected
          } else {
            setPose("No pose detected");
          }
        } catch (err) {
          console.error("Prediction error:", err);
        }
      }, "image/jpeg");
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Demo Page</h2>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ width: "600px", border: "1px solid #ccc", borderRadius: "8px" }}
      />
      <canvas ref={canvasRef} width={640} height={480} style={{ display: "none" }} />
      <h3>Detected Pose: {pose}</h3>
    </div>
  );
}

export default Demo;
