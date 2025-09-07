/** @format */
import React, { useEffect, useState } from "react";
import sulemanPic from "../assets/muhammad_suleman.jpg";

const ProfileCard = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(
    window.innerWidth <= 1024 && window.innerWidth > 768
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth <= 1024 && window.innerWidth > 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.profileCard,
          flexDirection: isMobile ? "column" : "row",
          textAlign: isMobile ? "center" : "left",
          padding: isMobile ? "30px 20px" : "40px",
          maxWidth: isMobile ? "90%" : isTablet ? "85%" : "1100px",
        }}
      >
        <div style={styles.profileContent}>
          <h1 style={styles.heading}>
            Meet Muhammad Suleman: Visionary Leader of MSN Academy
          </h1>
          <p style={styles.text}>
            Muhammad Suleman, Founder & CEO of MSN Academy, leverages his
            expertise in data analysis and digital technologies to empower
            freelancers and developers in Pakistan. He enhanced his skills
            through a data analytics internship at Systems Limited.
          </p>

          <div
            style={{
              ...styles.visionExperience,
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "15px" : "25px",
            }}
          >
            <div style={styles.box}>
              <h2 style={styles.subHeading}>Vision</h2>
              <p style={styles.text}>
                Empowering youth through practical, job-ready skills.
              </p>
            </div>
            <div style={styles.box}>
              <h2 style={styles.subHeading}>Experience</h2>
              <p style={styles.text}>
                Mentoring in Python, data analysis, and freelancing.
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            ...styles.profileImage,
            width: isMobile ? "100%" : "350px",
            marginTop: isMobile ? "20px" : "0",
          }}
        >
          <div style={styles.imageContainer}>
            {imageError ? (
              <div style={styles.placeholderImage}>
                <span style={styles.placeholderText}>MS</span>
              </div>
            ) : (
              <img
                src={sulemanPic}
                alt="Muhammad Suleman"
                style={styles.image}
                onError={handleImageError}
              />
            )}
            <div style={styles.imageOverlay}></div>
          </div>
          <div style={styles.nameTag}>
            <h3 style={styles.name}>Muhammad Suleman</h3>
            <p style={styles.title}>Founder & CEO, MSN Academy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f8f9fa",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  profileCard: {
    display: "flex",
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    margin: "0 auto",
    gap: "40px",
    transition: "all 0.3s ease",
  },
  profileContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  heading: {
    fontWeight: 700,
    color: "#000000",
    marginBottom: "20px",
    fontSize: "clamp(24px, 3vw, 32px)",
    lineHeight: "1.3",
  },
  text: {
    lineHeight: "1.6",
    color: "#555",
    fontSize: "clamp(14px, 1.8vw, 18px)",
    marginBottom: "25px",
  },
  visionExperience: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  box: {
    flex: 1,
    background: "linear-gradient(135deg, #f6f9fc 0%, #eef2f7 100%)",
    borderRadius: "15px",
    padding: "25px 20px",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  subHeading: {
    fontSize: "clamp(18px, 2vw, 22px)",
    fontWeight: 600,
    color: "#003366",
    marginBottom: "12px",
  },
  profileImage: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    maxWidth: "300px",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
    backgroundColor: "#003366",
    minHeight: "300px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s ease",
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#003366",
  },
  placeholderText: {
    fontSize: "48px",
    fontWeight: "bold",
    color: "white",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
    background: "linear-gradient(to top, rgba(0, 51, 102, 0.7), transparent)",
  },
  nameTag: {
    marginTop: "20px",
    textAlign: "center",
  },
  name: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#003366",
    margin: "0 0 5px 0",
  },
  title: {
    fontSize: "16px",
    color: "#666",
    margin: 0,
    fontStyle: "italic",
  },
};

export default ProfileCard;
