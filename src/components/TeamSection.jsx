/** @format */

import React from "react";

import MuhammadSuleman from "../assets/muhammad_suleman.jpg";
import RijaKhan from "../assets/rija_khan.jpg";
import AshbaAzeem from "../assets/ashba_azeem.jpg";
import HaadyaKhan from "../assets/haadya_khan.jpg";
import DaniyalAhmed from "../assets/daniyal_ahmed.jpg";
import LaraibAli from "../assets/laraib_ali.jpg";
import NajmRehman from "../assets/najm_rehman.jpg";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Muhammad Suleman",
      role: "Founder & CEO",
      description:
        "Passionate about mentoring in data science and freelancing.",
      image: MuhammadSuleman,
      social: true,
    },
    {
      name: "Rija Khan",
      role: "HR Admin",
      description:
        "Expert in employee relations and administrative HR processes",
      image: RijaKhan,
      social: true,
    },
    {
      name: "Ashba Azeem",
      role: "Content Manager",
      description:
        "Specializes in managing and creating engaging digital content.",
      image: AshbaAzeem,
      social: true,
    },
    {
      name: "Haadya Khan",
      role: "Content Marketing Member",
      description:
        "Creates and promotes engaging content to boost brand awareness and audience engagement.",
      image: HaadyaKhan,
      social: true,
    },
    {
      name: "Daniyal Ahmed",
      role: "Development Lead",
      description:
        "Proficient in software development and system architecture design",
      image: DaniyalAhmed,
      social: true,
    },
    {
      name: "Laraib Ali",
      role: "Strategic Finance Lead",
      description:
        "Guiding students in building successful freelancing careers.",
      image: LaraibAli,
      social: true,
    },
    {
      name: "Najm Ur Rehman",
      role: "Technical Mentor",
      description:
        "Guides learners in mastering technical skills and real-world projects.",
      image: NajmRehman,
      social: true,
    },
  ];

  return (
    <div style={styles.container}>
      {/* Inject hover CSS once */}
      <style>{hoverCSS}</style>

      <div style={styles.header}>
        <h1 style={styles.mainTitle}>Our Team</h1>
        <h2 style={styles.subTitle}>Management Team</h2>
        <div style={styles.divider}></div>
        <p style={styles.introText}>
          Meet the dedicated professionals who drive our mission forward with
          expertise and passion.
        </p>
      </div>

      <div style={styles.teamGrid}>
        {teamMembers.map((member, index) => (
          <div
            key={index}
            style={styles.memberCard}
            className="team-member-card"
          >
            <div style={styles.imageWrapper}>
              <div style={styles.circularImageContainer}>
                <img
                  src={member.image}
                  alt={member.name}
                  style={styles.memberImage}
                  className="member-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/200x200/003366/ffffff?text=" +
                      member.name.split(" ")[0].charAt(0) +
                      member.name.split(" ")[1].charAt(0);
                  }}
                />
                <div style={styles.imageHoverOverlay}></div>
              </div>
            </div>

            <div style={styles.memberInfo}>
              <h3 style={styles.memberName}>{member.name}</h3>
              <p style={styles.memberRole}>{member.role}</p>
              <p style={styles.memberDescription}>{member.description}</p>

              {member.social && (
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

const styles = {
  container: {
    padding: "80px 20px",
    backgroundColor: "#f8f9fa",
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: "100vh",
  },
  header: {
    textAlign: "center",
    marginBottom: "60px",
    maxWidth: "800px",
    marginLeft: "auto",
    marginRight: "auto",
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
  subTitle: {
    fontSize: "1.5rem",
    fontWeight: "500",
    color: "#555",
    margin: "0 0 20px 0",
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
};

// Media queries for responsive design
const mediaQueries = `
  @media (max-width: 1200px) {
    .team-section-grid {
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 25px;
      max-width: 1000px;
    }
    .team-member-card {
      padding: 20px 15px 25px;
    }
    .circular-image-container {
      width: 130px;
      height: 130px;
    }
  }

  @media (max-width: 900px) {
    .team-section-grid {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;
      max-width: 700px;
    }
    .main-title {
      font-size: 2.5rem;
    }
    .sub-title {
      font-size: 1.3rem;
    }
    .circular-image-container {
      width: 120px;
      height: 120px;
    }
    .member-name {
      font-size: 1.2rem;
    }
  }

  @media (max-width: 768px) {
    .team-section-container {
      padding: 60px 15px;
    }
    .team-section-header {
      margin-bottom: 40px;
    }
    .main-title {
      font-size: 2.2rem;
    }
    .sub-title {
      font-size: 1.2rem;
    }
    .intro-text {
      font-size: 1rem;
    }
    .team-section-grid {
      grid-template-columns: repeat(2, 1fr);
      max-width: 600px;
    }
  }

  @media (max-width: 576px) {
    .team-section-grid {
      grid-template-columns: 1fr;
      max-width: 400px;
    }
    .team-member-card {
      flex-direction: row;
      text-align: left;
      padding: 20px;
    }
    .image-wrapper {
      margin-bottom: 0;
      margin-right: 20px;
    }
    .member-info {
      text-align: left;
      align-items: flex-start;
    }
    .social-links {
      justify-content: flex-start;
    }
    .circular-image-container {
      width: 100px;
      height: 100px;
    }
  }

  @media (max-width: 400px) {
    .team-member-card {
      flex-direction: column;
      text-align: center;
    }
    .image-wrapper {
      margin-right: 0;
      margin-bottom: 15px;
    }
    .member-info {
      text-align: center;
      align-items: center;
    }
    .social-links {
      justify-content: center;
    }
  }
`;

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
      transform: none;
    }
  }

  ${mediaQueries}
`;

export default TeamSection;
