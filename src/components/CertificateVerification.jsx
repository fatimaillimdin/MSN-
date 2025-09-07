/** @format */
import React, { useState } from "react";
import { Header } from "./Header";
import Footer from "./Footer";
import certificateSeal from "../assets/certificate-seal.png";
import certificateBg from "../assets/certificate-bg.png";

const CertificateVerification = () => {
  const [role, setRole] = useState("Student");
  const [certificateId, setCertificateId] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async () => {
    if (!certificateId.trim()) {
      alert("Please enter a certificate ID");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `https://msn-certificate-application.vercel.app/api/certificate/getbycode/${certificateId}`
      );

      if (!response.ok) {
        throw new Error("Certificate not found or invalid");
      }

      const data = await response.json();

      setVerificationResult({
        valid: true,
        name: data.recipient_name, // 🔥 only this changes
        course: data.course_title,
        role: data.role,
        issueDate: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        certificateNumber: data.msn_id,
      });
    } catch (error) {
      setVerificationResult({ valid: false, message: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.pageContainer}>
      <Header />

      <main style={styles.main}>
        {/* Hero Section */}
        <section style={styles.hero}>
          <div style={styles.container}>
            <h1 style={styles.heroTitle}>Certificate Verification</h1>
            <p style={styles.heroText}>
              Easily verify your certificate issued by MSN Academy. Just select
              your role and enter your ID to access your certificate details.
            </p>
          </div>
        </section>

        {/* Verification Form */}
        <section style={styles.formSection}>
          <div style={styles.container}>
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}>Verify Your Certificate</h2>
              <p style={styles.formSubtitle}>Instant results available</p>

              <div style={styles.formGroup}>
                <label style={styles.label}>Role</label>
                <div style={styles.roleOptions}>
                  {["Student", "Intern", "N/A"].map((option) => (
                    <button
                      key={option}
                      style={{
                        ...styles.roleButton,
                        ...(role === option ? styles.roleButtonActive : {}),
                      }}
                      onClick={() => setRole(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Enter your Certificate ID</label>
                <input
                  type="text"
                  placeholder="Type here"
                  style={styles.input}
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                />
              </div>

              <button
                style={styles.verifyButton}
                onClick={handleVerify}
                disabled={isLoading}
              >
                {isLoading ? "Verifying..." : "Verify Certificate"}
              </button>
            </div>
          </div>
        </section>

        {/* Certificate Preview */}
        {verificationResult && verificationResult.valid && (
          <section style={styles.certificateSection}>
            <div style={styles.container}>
              <h2 style={styles.sectionTitle}>Your Certificate</h2>

              <div
                style={{
                  ...styles.certificatePreview,
                  backgroundImage: `url(${certificateBg})`,
                }}
              >
                <div style={styles.certificateBorder}>
                  <div style={styles.certificateHeader}>
                    <h3 style={styles.certificateTitle}>
                      Certificate of Completion
                    </h3>
                  </div>

                  <div style={styles.certificateBody}>
                    <p style={styles.presentedTo}>
                      This certificate is proudly presented to
                    </p>
                    <h2 style={styles.recipientName}>
                      {verificationResult.name}
                    </h2>
                    <p style={styles.courseName}>
                      For successfully completing{" "}
                      <strong>{verificationResult.course}</strong>
                    </p>

                    <div style={styles.detailsGrid}>
                      <div style={styles.detailItem}>
                        <span style={styles.detailLabel}>Issue Date</span>
                        <span style={styles.detailValue}>
                          {verificationResult.issueDate}
                        </span>
                      </div>
                      <div style={styles.detailItem}>
                        <span style={styles.detailLabel}>Certificate No.</span>
                        <span style={styles.detailValue}>
                          {verificationResult.certificateNumber}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={styles.certificateFooter}>
                    <div style={styles.signature}>
                      <div style={styles.signatureLine}></div>
                      <p style={styles.signatureLabel}>Authorized Signature</p>
                    </div>
                    <div style={styles.seal}>
                      <img
                        src={certificateSeal}
                        alt="Certificate Seal"
                        style={styles.sealImage}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Invalid certificate */}
        {verificationResult && !verificationResult.valid && (
          <section style={styles.certificateSection}>
            <div style={styles.container}>
              <h2 style={{ color: "red", textAlign: "center" }}>
                ❌ {verificationResult.message}
              </h2>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: "100vh",
    display: "block",
    backgroundColor: "#fff",
  },
  main: { width: "100%" },
  container: { margin: "0 auto", padding: "0 20px", width: "100vw" },
  hero: {
    background: "linear-gradient(135deg, #0a1f44 0%, #003366 100%)",
    color: "white",
    padding: "80px 0 60px",
    textAlign: "center",
  },
  heroTitle: { fontSize: "2.5rem", fontWeight: "700", marginBottom: "20px" },
  heroText: {
    fontSize: "1.2rem",
    maxWidth: "800px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
  formSection: { padding: "60px 0", backgroundColor: "#f8f9fa" },
  formCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
    maxWidth: "600px",
    margin: "0 auto",
  },
  formTitle: {
    fontSize: "1.8rem",
    fontWeight: "600",
    marginBottom: "10px",
    textAlign: "center",
  },
  formSubtitle: { textAlign: "center", color: "#6c757d", marginBottom: "30px" },
  formGroup: { marginBottom: "25px" },
  label: { display: "block", marginBottom: "10px", fontWeight: "500" },
  roleOptions: { display: "flex", gap: "10px", flexWrap: "wrap" },
  roleButton: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "1px solid #4d5156ff",
    backgroundColor: "#445362ff",
    cursor: "pointer",
    transition: "all 0.2s ease",
    color: "white",
  },
  roleButtonActive: { backgroundColor: "#003366", borderColor: "#003366" },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #dee2e6",
    borderRadius: "6px",
    fontSize: "16px",
  },
  verifyButton: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#003366",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  certificateSection: { padding: "60px 0", backgroundColor: "white" },
  sectionTitle: {
    fontSize: "2rem",
    fontWeight: "600",
    marginBottom: "30px",
    textAlign: "center",
  },
  certificatePreview: {
    borderRadius: "16px",
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
  },
  certificateBorder: {
    border: "8px double #003366",
    padding: "40px",
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  certificateHeader: { textAlign: "center", marginBottom: "20px" },
  certificateTitle: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#003366",
    fontFamily: "serif",
  },
  certificateBody: { textAlign: "center", marginBottom: "40px" },
  presentedTo: { fontSize: "1.2rem", marginBottom: "10px", color: "#6c757d" },
  recipientName: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    margin: "15px 0",
    color: "#111",
    fontFamily: "cursive",
  },
  courseName: {
    fontSize: "1.4rem",
    color: "#495057",
    marginBottom: "30px",
  },
  detailsGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "60px",
    marginTop: "20px",
  },
  detailItem: { textAlign: "center" },
  detailLabel: { fontSize: "0.9rem", color: "#6c757d", marginBottom: "5px" },
  detailValue: { fontWeight: "600", color: "#111" },
  certificateFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  signature: { textAlign: "left" },
  signatureLine: {
    width: "200px",
    height: "1px",
    backgroundColor: "#343a40",
    marginBottom: "5px",
  },
  signatureLabel: { fontSize: "0.9rem", color: "#6c757d" },
  seal: { textAlign: "right" },
  sealImage: { width: "100px", opacity: 0.9 },
};

export default CertificateVerification;
