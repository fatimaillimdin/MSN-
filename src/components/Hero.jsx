/** @format */

import React from "react";
import { Button } from "./Button";
import heroImage from "../assets/hero-image.png";

export const Hero = () => {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <h1 style={styles.title}>
          Empowering Pakistan’s Freelancers & Developers
        </h1>
        <p style={styles.subtitle}>
          Join our academy today and unlock premium learning tools, expert
          mentorship, and hands-on projects to put your new skills into action.
        </p>
        <Button text="Join now" variant="red" />
      </div>
    </section>
  );
};

const styles = {
  hero: {
    backgroundImage: `url(${heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "0 20px",
    color: "white",
    textAlign: "left",
  },
  content: {
    maxWidth: "800px",
  },
  title: {
    fontSize: "clamp(28px, 5vw, 52px)",
    fontWeight: "700",
    lineHeight: "1.3",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "clamp(14px, 2vw, 18px)",
    marginBottom: "30px",
    lineHeight: "1.6",
  },
};
