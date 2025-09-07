/** @format */
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courseData";
import { Header } from "./Header";
import Footer from "./Footer";

export const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === parseInt(id));

  if (!course) return <h2 style={{ color: "black" }}>Course not found</h2>;

  const getYouTubeId = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYouTubeId(course.videoUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div style={styles.wrapper}>
      <Header />
      <div style={styles.container}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back to Courses
        </button>

        <div style={styles.header}>
          <h1 style={styles.heading}>{course.title}</h1>
          <p style={styles.tagline}>
            Join our comprehensive course to elevate your skills and career
          </p>

          <div style={styles.ratingContainer}>
            <span style={styles.rating}>{course.rating}</span>
            <span style={styles.price}>{course.price}</span>
          </div>
        </div>

        <div style={styles.content}>
          <div style={styles.mainContent}>
            {/* Video Demo Section Only - Picture Removed */}
            <div style={styles.videoSection}>
              <h3 style={styles.subHeading}>Course Demo</h3>
              <div style={styles.videoContainer}>
                {videoId ? (
                  <iframe
                    style={styles.video}
                    src={embedUrl}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <p>Video not available</p>
                )}
              </div>
            </div>

            <div style={styles.details}>
              <div style={styles.overview}>
                <h3 style={styles.subHeading}>✘ Course Overview</h3>
                <p>{course.overview}</p>
              </div>

              <div style={styles.includes}>
                <h3 style={styles.subHeading}>What's Included</h3>
                <div style={styles.includesGrid}>
                  {course.includes.map((item, i) => (
                    <div key={i} style={styles.includeItem}>
                      <span style={styles.checkmark}>✔</span> {item}
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.outcomes}>
                <h3 style={styles.subHeading}>✘ Learning Outcomes</h3>
                <p>{course.outcomes}</p>
              </div>

              <div style={styles.audience}>
                <h3 style={styles.subHeading}>✘ Target Audience</h3>
                <p>{course.audience}</p>
              </div>

              <div style={styles.duration}>
                <h3 style={styles.subHeading}>✘ Course Duration</h3>
                <p>{course.duration}</p>
              </div>

              <div style={styles.fee}>
                <h3 style={styles.subHeading}>✘ Enrollment Fee</h3>
                <p>{course.fee}</p>
              </div>

              <div style={styles.instructor}>
                <h3 style={styles.subHeading}>✘ Instructor Profile</h3>
                <p>
                  <b>{course.instructor.name}</b> -{" "}
                  {course.instructor.experience}
                </p>
                <p>{course.instructor.bio}</p>
              </div>

              {course.testimonials && course.testimonials.length > 0 && (
                <div style={styles.testimonials}>
                  <h3 style={styles.subHeading}>✘ Student Testimonials</h3>
                  <div style={styles.testimonialGrid}>
                    {course.testimonials.map((testimonial, index) => (
                      <div key={index} style={styles.testimonial}>
                        <p>"{testimonial}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={styles.sidebar}>
            <div style={styles.enrollmentBox}>
              <h3 style={styles.enrollHeading}>Enroll in this Course</h3>
              <p style={styles.enrollPrice}>{course.price}</p>

              <div style={styles.enrollIncludes}>
                <h4>This course includes:</h4>
                <ul style={styles.enrollList}>
                  {course.includes.slice(0, 4).map((item, i) => (
                    <li key={i}>✔ {item}</li>
                  ))}
                </ul>
              </div>

              <div style={styles.enrollButtons}>
                <button
                  style={styles.enrollBtn}
                  onClick={() =>
                    window.open("https://forms.gle/c82S9HnVPQCKf1vE8", "_blank")
                  }
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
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
    padding: "120px 20px 40px",
    background: "#fff",
    color: "black",
    fontFamily: "Arial, sans-serif",
    flex: 1,
  },
  backBtn: {
    background: "#003366",
    border: "none",
    color: "white",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "30px",
    fontSize: "16px",
  },
  header: {
    marginBottom: "40px",
    textAlign: "center",
  },
  heading: {
    fontSize: "42px",
    marginBottom: "15px",
    fontWeight: "bold",
    color: "#003366",
  },
  tagline: {
    fontSize: "18px",
    color: "#666",
    marginBottom: "20px",
  },
  ratingContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    alignItems: "center",
  },
  rating: {
    fontSize: "18px",
    color: "#003366",
    fontWeight: "bold",
  },
  price: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#003366",
  },
  content: {
    display: "flex",
    flexDirection: "row",
    gap: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  mainContent: {
    flex: 3,
  },
  sidebar: {
    flex: 1,
  },
  videoSection: {
    marginBottom: "40px",
  },
  videoContainer: {
    position: "relative",
    paddingBottom: "56.25%",
    height: 0,
    overflow: "hidden",
    borderRadius: "10px",
  },
  video: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  subHeading: {
    fontSize: "24px",
    marginBottom: "15px",
    color: "#003366",
  },
  includes: {
    marginBottom: "20px",
  },
  includesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
  },
  includeItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    background: "#f5f5f5",
    borderRadius: "8px",
  },
  checkmark: {
    color: "#003366",
    fontWeight: "bold",
  },
  testimonialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  testimonial: {
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "8px",
    fontStyle: "italic",
  },
  enrollmentBox: {
    background: "#f5f5f5",
    padding: "25px",
    borderRadius: "10px",
    position: "sticky",
    top: "120px",
  },
  enrollHeading: {
    fontSize: "22px",
    marginBottom: "15px",
    textAlign: "center",
    color: "#003366",
  },
  enrollPrice: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#003366",
    textAlign: "center",
    marginBottom: "20px",
  },
  enrollIncludes: {
    marginBottom: "25px",
  },
  enrollList: {
    paddingLeft: "20px",
    lineHeight: "1.8",
  },
  enrollButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  enrollBtn: {
    padding: "15px",
    background: "#003366",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "bold",
  },

  "@media (max-width: 1024px)": {
    content: {
      flexDirection: "column",
    },
    sidebar: {
      order: -1,
      marginBottom: "40px",
    },
    enrollmentBox: {
      position: "relative",
      top: 0,
    },
  },
};

const responsiveStyles = {
  "@media (max-width: 768px)": {
    container: {
      padding: "100px 15px 30px",
    },
    heading: {
      fontSize: "32px",
    },
    includesGrid: {
      gridTemplateColumns: "1fr",
    },
    testimonialGrid: {
      gridTemplateColumns: "1fr",
    },
    ratingContainer: {
      flexDirection: "column",
      gap: "10px",
    },
  },
};

Object.keys(responsiveStyles["@media (max-width: 768px)"]).forEach((key) => {
  styles[key] = {
    ...styles[key],
    ...responsiveStyles["@media (max-width: 768px)"][key],
  };
});
