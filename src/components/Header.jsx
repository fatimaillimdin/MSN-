/** @format */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import companyLogo from "../assets/company-logo1.png";
import navbarBg from "../assets/navbar-bg.jpg";
import { Button } from "./Button";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <header style={styles.header}>
      {/* Background image */}
      <div style={styles.background}></div>

      {/* Glass overlay with content */}
      <div style={styles.glass}>
        {/* Left side - Logo + Nav */}
        <div style={styles.left}>
          <img
            src={companyLogo}
            alt="Logo"
            style={styles.logo}
            onClick={() => handleNavigation("/")}
          />

          {/* Desktop Nav */}
          {!isMobile && (
            <nav style={styles.nav}>
              <button
                style={styles.navItem}
                onClick={() => handleNavigation("/")}
              >
                Home
              </button>
              <button
                style={styles.navItem}
                onClick={() => handleNavigation("/courses")}
              >
                Courses
              </button>
              <button
                style={styles.navItem}
                onClick={() => handleNavigation("/certificate")}
              >
                Certificate
              </button>
              <button
                style={styles.navItem}
                onClick={() => handleNavigation("/contact")}
              >
                Contact Us
              </button>
            </nav>
          )}
        </div>

        {/* Right side */}
        <div style={styles.right}>
          <Button text="Learn" />

          {/* Hamburger (only mobile) */}
          {isMobile && (
            <div
              style={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div style={styles.bar}></div>
              <div style={styles.bar}></div>
              <div style={styles.bar}></div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobile && menuOpen && (
        <nav style={styles.navMobile}>
          <button style={styles.navItem} onClick={() => handleNavigation("/")}>
            Home
          </button>
          <button
            style={styles.navItem}
            onClick={() => handleNavigation("/courses")}
          >
            Courses
          </button>
          <button
            style={styles.navItem}
            onClick={() => handleNavigation("/certificate")}
          >
            Certificate
          </button>
          <button
            style={styles.navItem}
            onClick={() => handleNavigation("/contact")}
          >
            Contact Us
          </button>
        </nav>
      )}
    </header>
  );
};

const styles = {
  header: {
    position: "fixed",
    top: 10,
    left: "50%",
    transform: "translateX(-50%)",
    width: "90%",
    borderRadius: "30px",
    zIndex: 1000,
  },
  background: {
    position: "absolute",
    inset: 0,
    backgroundImage: `url(${navbarBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: 0,
    borderRadius: "30px",
  },
  glass: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "6px 20px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(50px)",
    borderRadius: "30px",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
  },
  logo: {
    height: "50px",
    width: "70px",
    borderRadius: "50%",
    objectFit: "cover",
    cursor: "pointer",
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  navItem: {
    color: "white",
    textDecoration: "none",
    fontSize: "17px",
    fontWeight: "550",
    cursor: "pointer",
    background: "none",
    border: "none",
    padding: 0,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  hamburger: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "25px",
    height: "20px",
    cursor: "pointer",
    zIndex: 1001,
  },
  bar: {
    height: "3px",
    width: "100%",
    backgroundColor: "white",
    borderRadius: "5px",
  },
  navMobile: {
    position: "absolute",
    top: "70px",
    right: "20px",
    background: "rgba(0,0,0,0.95)",
    borderRadius: "10px",
    padding: "15px",
    flexDirection: "column",
    gap: "15px",
    display: "flex",
    zIndex: 2000,
  },
};
