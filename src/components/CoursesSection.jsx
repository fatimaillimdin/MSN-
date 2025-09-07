/** @format */
import React from "react";
import { useNavigate } from "react-router-dom";
import { courses } from "../data/courseData";

export const CoursesSection = () => {
  const navigate = useNavigate();
  const displayedCourses = courses.slice(0, 3);

  return (
    <section id="courses" style={styles.container}>
      <h2 style={styles.heading}>Explore Our Comprehensive Course Offerings</h2>
      <p style={styles.subheading}>
        At MSN Academy, we provide a diverse range of courses designed to equip
        you with the skills needed for success in the digital world. Whether
        you're a beginner or looking to enhance your expertise, we have
        something for everyone.
      </p>

      <div style={styles.grid}>
        {displayedCourses.map((course) => (
          <div
            key={course.id}
            style={styles.card}
            onClick={() => navigate(`/courses/${course.id}`)}
          >
            <img src={course.img} alt={course.title} style={styles.img} />
            <div style={styles.content}>
              <h3 style={styles.courseTitle}>{course.title}</h3>
              <p style={styles.certificate}>Professional Certificate</p>
              <p style={styles.rating}>⭐ {course.rating}</p>
              <p style={styles.price}>{course.price}</p>
              <div style={styles.btnGroup}>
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
                  Enroll now
                </button>
                <button
                  style={styles.demoBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(course.videoUrl, "_blank");
                  }}
                >
                  Watch demo
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button style={styles.viewMoreBtn} onClick={() => navigate("/courses")}>
        View More Courses →
      </button>
    </section>
  );
};

const styles = {
  container: {
    padding: "4rem 2rem",
    textAlign: "center",
    background: "#fff",
    color: "#000",
  },
  heading: {
    fontSize: "2.2rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    color: "#003366",
  },
  subheading: {
    fontSize: "1.1rem",
    color: "#555",
    marginBottom: "2rem",
    maxWidth: "800px",
    margin: "0 auto 2rem",
    lineHeight: "1.6",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    border: "1px solid #eee",
    borderRadius: "12px",
    overflow: "hidden",
    transition: "0.3s",
    background: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  img: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "1.5rem",
  },
  courseTitle: {
    fontSize: "1.4rem",
    fontWeight: "600",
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
    color: "#000000ff",
    fontWeight: "bold",
  },
  price: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#003366",
    marginBottom: "1rem",
  },
  btnGroup: {
    display: "flex",
    gap: "0.8rem",
    justifyContent: "center",
  },
  enrollBtn: {
    background: "#003366",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    flex: 1,
  },
  demoBtn: {
    background: "#cc0000",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    flex: 1,
  },
  viewMoreBtn: {
    marginTop: "1rem",
    padding: "12px 24px",
    border: "1px solid #003366",
    borderRadius: "8px",
    background: "transparent",
    cursor: "pointer",
    color: "#003366",
    fontWeight: "bold",
    fontSize: "1rem",
  },
};
