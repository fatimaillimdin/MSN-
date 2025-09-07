/** @format */
import React from "react";

import MuhammadFurqan from "../assets/muhammad_furqan.jpg";
import BissamAkbar from "../assets/bissam_akbar.jpg";
import FizzaKhokhar from "../assets/fizza_khokhar.jpg";
import NajmRehman from "../assets/najm_rehman.jpg";
import MuhammadSuleman from "../assets/muhammad_suleman.jpg";
import DaniyalAhmed from "../assets/daniyal_ahmed.jpg";
import ShahmirSandhu from "../assets/shahmir_sandhu.jpg";
import SyedWahab from "../assets/syed_wahab.jpg";
import FaseehSiddique from "../assets/faseeh_siddique.jpg";

const TrainerTeam = () => {
  const trainers = [
    {
      name: "Muhammad Furqan",
      role: "Full Stack Graphic Trainer",
      description:
        "Trains learners in creative and technical graphic design skills",
      image: MuhammadFurqan,
      social: true,
    },
    {
      name: "Bissam Akbar",
      role: "Digital Marketing Trainer",
      description:
        "Trains learners in strategies and tools for effective online marketing.",
      image: BissamAkbar,
      social: true,
    },
    {
      name: "Fizza Khokhar",
      role: "Full Stack Developer | Frontend Trainer",
      description:
        "Develops end-to-end web solutions and trains learners in frontend technologies.",
      image: FizzaKhokhar,
      social: true,
    },
    {
      name: "Najm Ur Rehman",
      role: "Full Stack Developer | App Dev Trainer",
      description:
        "Builds complete web solutions and trains learners in app development.",
      image: NajmRehman,
      social: true,
    },
    {
      name: "Muhammad Suleman Nagri",
      role: "Data Analyst Trainer",
      description:
        "Trains learners in data analysis, visualization, and interpretation for informed decision-making.",
      image: MuhammadSuleman,
      social: true,
    },
    {
      name: "Daniyal Ahmed",
      role: "Frontend Trainer",
      description:
        "Trains learners in designing and developing responsive, user-friendly web interfaces.",
      image: DaniyalAhmed,
      social: true,
    },
    {
      name: "Shahmir Sandhu",
      role: "MERN Backend Trainer",
      description:
        "Trains learners in building and managing backend systems using the MERN stack.",
      image: ShahmirSandhu,
      social: true,
    },
    {
      name: "Syed Abdul Wahab",
      role: "Competitive Programming Trainer",
      description:
        "Trains learners in problem-solving, algorithms, and coding skills for programming competitions.",
      image: SyedWahab,
      social: true,
    },
    {
      name: "Faseeh Siddique",
      role: "Python Programming Trainer",
      description: "Trains learners in Python programming and applications.",
      image: FaseehSiddique,
      social: true,
    },
  ];

  return (
    <div style={styles.container}>
      {/* Inject hover CSS once */}
      <style>{hoverCSS}</style>

      <div style={styles.header}>
        <h1 style={styles.mainTitle}>Trainer Team</h1>
        <div style={styles.divider}></div>
        <p style={styles.introText}>
          Meet our expert trainers who are dedicated to helping you master new
          skills and advance your career.
        </p>
      </div>

      <div style={styles.teamGrid}>
        {trainers.map((trainer, index) => (
          <div
            key={index}
            style={styles.memberCard}
            className="team-member-card"
          >
            <div style={styles.imageWrapper}>
              <div style={styles.circularImageContainer}>
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  style={styles.memberImage}
                  className="member-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/200x200/003366/ffffff?text=" +
                      trainer.name.split(" ")[0].charAt(0) +
                      (trainer.name.split(" ")[1]
                        ? trainer.name.split(" ")[1].charAt(0)
                        : "");
                  }}
                />
                <div
                  style={styles.imageHoverOverlay}
                  className="image-hover-overlay"
                ></div>
              </div>
            </div>

            <div style={styles.memberInfo}>
              <h3 style={styles.memberName}>{trainer.name}</h3>
              <p style={styles.memberRole}>{trainer.role}</p>
              <p style={styles.memberDescription}>{trainer.description}</p>

              {trainer.social && (
                <div style={styles.socialLinks}>
                  <a
                    href="#"
                    className="social-link"
                    style={styles.socialLink}
                    aria-label="Twitter profile"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="social-link"
                    style={styles.socialLink}
                    aria-label="LinkedIn profile"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// === Inline style objects ===
const styles = {
  container: {
    padding: "80px 20px",
    backgroundColor: "#f8f9fa",
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: "100vh",
    width: "100%",
    overflowX: "hidden",
  },
  header: {
    textAlign: "center",
    marginBottom: "60px",
    maxWidth: "800px",
    marginLeft: "auto",
    marginRight: "auto",
    padding: "0 15px",
  },
  mainTitle: {
    fontSize: "2.8rem",
    fontWeight: "700",
    color: "#003366",
    margin: "0 0 10px 0",
    background: "linear-gradient(135deg, #003366 0%, #0066aa 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  introText: {
    fontSize: "1.1rem",
    color: "#666",
    lineHeight: "1.6",
    margin: "30px 0 0 0",
    fontStyle: "italic",
  },
  divider: {
    height: "4px",
    width: "80px",
    backgroundColor: "#003366",
    margin: "20px auto",
    borderRadius: "2px",
  },
  teamGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 15px",
  },
  memberCard: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "25px 20px 30px",
    textAlign: "center",
    border: "1px solid rgba(0, 51, 102, 0.1)",
  },
  imageWrapper: {
    marginBottom: "20px",
  },
  circularImageContainer: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    overflow: "hidden",
    position: "relative",
    margin: "0 auto",
    border: "4px solid #f0f7ff",
    boxShadow: "0 5px 15px rgba(0, 51, 102, 0.2)",
  },
  memberImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "all 0.3s ease",
  },
  imageHoverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 51, 102, 0.1)",
    opacity: 0,
    transition: "opacity 0.3s ease",
    borderRadius: "50%",
  },
  memberInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  memberName: {
    fontSize: "1.3rem",
    fontWeight: "600",
    color: "#003366",
    margin: "0 0 8px 0",
  },
  memberRole: {
    fontSize: "0.95rem",
    fontWeight: "500",
    color: "#e74c3c",
    margin: "0 0 15px 0",
    padding: "5px 12px",
    backgroundColor: "rgba(231, 76, 60, 0.1)",
    borderRadius: "20px",
    display: "inline-block",
  },
  memberDescription: {
    fontSize: "0.95rem",
    color: "#555",
    lineHeight: "1.5",
    marginBottom: "20px",
    flex: 1,
  },
  socialLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "auto",
  },
  socialLink: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#f0f7ff",
    color: "#003366",
    textDecoration: "none",
    transition: "all 0.3s ease",
    border: "1px solid rgba(0, 51, 102, 0.1)",
  },

  // Media queries for responsiveness
  "@media (max-width: 1200px)": {
    teamGrid: {
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: "25px",
    },
    memberCard: {
      padding: "22px 18px 28px",
    },
    circularImageContainer: {
      width: "130px",
      height: "130px",
    },
  },

  "@media (max-width: 992px)": {
    container: {
      padding: "70px 20px",
    },
    header: {
      marginBottom: "50px",
    },
    mainTitle: {
      fontSize: "2.5rem",
    },
    teamGrid: {
      gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
      gap: "22px",
    },
    memberCard: {
      padding: "20px 16px 25px",
    },
    circularImageContainer: {
      width: "120px",
      height: "120px",
    },
    memberName: {
      fontSize: "1.2rem",
    },
    memberRole: {
      fontSize: "0.9rem",
    },
    memberDescription: {
      fontSize: "0.9rem",
    },
  },

  "@media (max-width: 768px)": {
    container: {
      padding: "60px 15px",
    },
    header: {
      marginBottom: "40px",
    },
    mainTitle: {
      fontSize: "2.2rem",
    },
    introText: {
      fontSize: "1rem",
    },
    teamGrid: {
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "20px",
    },
    memberCard: {
      padding: "18px 15px 22px",
    },
    circularImageContainer: {
      width: "110px",
      height: "110px",
    },
    memberName: {
      fontSize: "1.15rem",
    },
  },

  "@media (max-width: 576px)": {
    container: {
      padding: "50px 10px",
    },
    header: {
      marginBottom: "35px",
    },
    mainTitle: {
      fontSize: "2rem",
    },
    introText: {
      fontSize: "0.95rem",
    },
    divider: {
      width: "60px",
      margin: "15px auto",
    },
    teamGrid: {
      gridTemplateColumns: "1fr",
      maxWidth: "400px",
      gap: "25px",
    },
    memberCard: {
      padding: "20px 15px",
    },
    circularImageContainer: {
      width: "100px",
      height: "100px",
    },
    memberName: {
      fontSize: "1.1rem",
    },
    memberRole: {
      fontSize: "0.85rem",
      padding: "4px 10px",
    },
    memberDescription: {
      fontSize: "0.85rem",
    },
    socialLink: {
      width: "32px",
      height: "32px",
    },
  },

  "@media (max-width: 400px)": {
    container: {
      padding: "40px 10px",
    },
    mainTitle: {
      fontSize: "1.8rem",
    },
    circularImageContainer: {
      width: "90px",
      height: "90px",
    },
  },
};

// === Hover CSS (via <style>) ===
const hoverCSS = `
  .team-member-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
  }
  .team-member-card:hover .member-image {
    transform: scale(1.1);
  }
  .team-member-card:hover .image-hover-overlay {
    opacity: 1;
  }
  .social-link:hover {
    background-color: #003366 !important;
    color: white !important;
    transform: translateY(-2px);
    box-shadow: 0 5px 10px rgba(0, 51, 102, 0.2);
  }
  
  /* Responsive adjustments for hover effects */
  @media (max-width: 576px) {
    .team-member-card:hover {
      transform: translateY(-4px);
    }
  }
`;

export default TrainerTeam;
