/** @format */
import React, { useState, useEffect } from "react";

export const Button = ({ text, variant }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getStyle = () => {
    if (variant === "red") {
      return {
        backgroundColor: "#b91c1c",
        color: "white",
        padding: isMobile ? "10px 18px" : "16px 28px",
        borderRadius: "50px",
        fontSize: isMobile ? "14px" : "20px",
        border: "none",
        cursor: "pointer",
      };
    }
    return {
      backgroundColor: "#111827",
      color: "white",
      padding: isMobile ? "8px 16px" : "10px 22px",
      borderRadius: "50px",
      fontSize: isMobile ? "13px" : "17px",
      border: "none",
      cursor: "pointer",
    };
  };

  // ✅ Handle click → open Google Form in new tab
  const handleClick = () => {
    window.open("https://forms.gle/c82S9HnVPQCKf1vE8", "_blank");
  };

  return (
    <button style={getStyle()} onClick={handleClick}>
      {text}
    </button>
  );
};
