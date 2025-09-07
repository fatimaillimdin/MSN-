/** @format */

import React, { useState } from "react";
import { Header } from "./Header";
import Footer from "./Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.pageContainer}>
      <Header />

      <main style={styles.main}>
        {/* Hero Section */}
        <section style={styles.hero}>
          <div style={styles.container}>
            <h1 style={styles.heroTitle}>Connect With Us</h1>
            <p style={styles.heroText}>
              Explore how to connect with us for support, collaboration, or any
              inquiries we're here to help you grow
            </p>
          </div>
        </section>

        {/* Background Pattern Section */}
        <div style={styles.backgroundPattern}></div>

        {/* Contact Form & Info Section */}
        <section style={styles.contactSection}>
          <div style={styles.container}>
            <div style={styles.contactGrid}>
              {/* Contact Form */}
              <div style={styles.formContainer}>
                <h2 style={styles.sectionTitle}>Contact Us</h2>
                <p style={styles.sectionSubtitle}>
                  We'd love to hear from you!
                </p>

                <form style={styles.form} onSubmit={handleSubmit}>
                  <div style={styles.formGroup}>
                    <label htmlFor="name" style={styles.label}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      style={styles.input}
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label htmlFor="email" style={styles.label}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      style={styles.input}
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label htmlFor="message" style={styles.label}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      style={styles.textarea}
                      placeholder="Type your message..."
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" style={styles.submitButton}>
                    Submit
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div style={styles.infoContainer}>
                <h2 style={styles.sectionTitle}>Get In Touch</h2>

                <div style={styles.contactInfo}>
                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <div style={styles.contactDetails}>
                      <h3 style={styles.contactType}>Phone</h3>
                      <p style={styles.contactValue}>+92 324 8290853</p>
                    </div>
                  </div>

                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <div style={styles.contactDetails}>
                      <h3 style={styles.contactType}>Email</h3>
                      <p style={styles.contactValue}>
                        msn.academy269@gmail.com
                      </p>
                    </div>
                  </div>

                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div style={styles.contactDetails}>
                      <h3 style={styles.contactType}>Address</h3>
                      <p style={styles.contactValue}>Karachi, Sindh</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
    width: "100%",
    overflowX: "hidden",
  },
  main: {
    flex: 1,
    width: "100%",
  },
  container: {
    // maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    // width: "100%",
    width: "100vw",
  },
  hero: {
    background: "linear-gradient(135deg, #0a1f39ff 0%, #062855ff 100%)",
    color: "white",
    padding: "80px 0 60px",
    textAlign: "center",
    width: "100%",
  },
  heroTitle: {
    fontSize: "2.5rem",
    fontWeight: "700",
    marginBottom: "20px",
  },
  heroText: {
    fontSize: "1.2rem",
    maxWidth: "800px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "500px",
    backgroundImage: "url('/api/placeholder/1920/500')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: -1,
    opacity: 0.1,
  },
  contactSection: {
    padding: "60px 0",
    backgroundColor: "#fff",
    width: "100%",
    position: "relative",
    zIndex: 1,
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "50px",
    alignItems: "start",
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    border: "1px solid #e0e0e0",
  },
  infoContainer: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    border: "1px solid #e0e0e0",
  },
  sectionTitle: {
    fontSize: "1.8rem",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#0d2f5a",
  },
  sectionSubtitle: {
    color: "#6c757d",
    marginBottom: "30px",
    fontSize: "1.1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  formGroup: {
    marginBottom: "25px",
  },
  label: {
    display: "block",
    marginBottom: "10px",
    fontWeight: "500",
    color: "#0d2f5a",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #dee2e6",
    borderRadius: "6px",
    fontSize: "16px",
    transition: "border-color 0.2s ease",
    color: "#333",
    backgroundColor: "#fff",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #dee2e6",
    borderRadius: "6px",
    fontSize: "16px",
    fontFamily: "inherit",
    resize: "vertical",
    minHeight: "120px",
    transition: "border-color 0.2s ease",
    color: "#333",
    backgroundColor: "#fff",
    boxSizing: "border-box",
  },
  submitButton: {
    padding: "14px",
    backgroundColor: "#0d2f5a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    width: "100%",
  },
  contactInfo: {
    marginTop: "30px",
  },
  contactItem: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "30px",
  },
  contactIcon: {
    marginRight: "15px",
    color: "#0d2f5a",
    flexShrink: 0,
  },
  contactDetails: {
    flex: 1,
  },
  contactType: {
    fontSize: "1.1rem",
    fontWeight: "600",
    marginBottom: "5px",
    color: "#0d2f5a",
  },
  contactValue: {
    color: "#333",
    margin: 0,
  },

  "@media (max-width: 992px)": {
    contactGrid: {
      gridTemplateColumns: "1fr",
      gap: "30px",
    },
  },
  "@media (max-width: 768px)": {
    heroTitle: {
      fontSize: "2rem",
    },
    heroText: {
      fontSize: "1rem",
    },
    formContainer: {
      padding: "30px 20px",
    },
    infoContainer: {
      padding: "30px 20px",
    },
    sectionTitle: {
      fontSize: "1.5rem",
    },
  },
  "@media (max-width: 480px)": {
    hero: {
      padding: "60px 0 40px",
    },
    contactSection: {
      padding: "40px 0",
    },
  },
};

export default Contact;
