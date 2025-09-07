/** @format */
import React from "react";
import { useNavigate } from "react-router-dom";
import { courses } from "../data/courseData";
import { Header } from "./Header";
import Footer from "./Footer";

export const AllCourses = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      {/* <Header /> */}
      <div style={styles.container}>
        <h2 style={styles.heading}>
          Explore Our Comprehensive Course Offerings for Aspiring Digital
          Professionals
        </h2>
        <p style={styles.subheading}>
          Browse our full catalog of courses designed to help you succeed in the
          digital world
        </p>

        <div style={styles.grid}>
          {courses.map((course) => (
            <div
              key={course.id}
              style={styles.card}
              onClick={() => navigate(`/courses/${course.id}`)}
            >
              <img src={course.img} alt={course.title} style={styles.image} />
              <div style={styles.content}>
                <h3 style={styles.title}>{course.title}</h3>
                <p style={styles.certificate}>Professional Certificate</p>
                <p style={styles.rating}>⭐ {course.rating}</p>
                <p style={styles.price}>{course.price}</p>
                <div style={styles.buttons}>
                  <button
                    style={styles.enrollBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(
                        "https://forms.gle/c82S9HnVPQCKf1vE8",
                        "_blank"
                      );
                    }}
                  >
                    Enroll Now
                  </button>
                  <button
                    style={styles.demoBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(course.videoUrl, "_blank");
                    }}
                  >
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  container: {
    padding: "120px 20px",
    background: "#fff",
    minHeight: "100vh",
    color: "#000",
    width: "100vw",
    flex: 1,
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "32px",
    fontWeight: "bold",
    color: "#003366",
  },
  subheading: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "18px",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
    cursor: "pointer",
    background: "#fff",
    transition: "0.3s",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "1.5rem",
  },
  title: {
    fontSize: "1.4rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
    color: "#003366",
  },
  certificate: {
    fontSize: "0.9rem",
    color: "#777",
    marginBottom: "0.5rem",
  },
  rating: {
    margin: "0.5rem 0",
    color: "#003366",
    fontWeight: "bold",
  },
  price: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#003366",
    marginBottom: "1rem",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  enrollBtn: {
    flex: 1,
    padding: "10px",
    background: "#003366",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  demoBtn: {
    flex: 1,
    padding: "10px",
    background: "#cc0000",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
