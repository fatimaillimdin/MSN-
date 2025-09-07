/** @format */
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Home } from "./components/Home";
import { CoursesSection } from "./components/CoursesSection";
import { AllCourses } from "./components/AllCourses";
import { CourseDetail } from "./components/CourseDetail";
import ProfileCard from "./components/ProfileCard1";
import TeamSection from "./components/TeamSection";
import TrainerTeam from "./components/TrainerTeam";
import Footer from "./components/Footer";
import CertificateVerification from "./components/CertificateVerification";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <div style={{ backgroundColor: "#000" }}>
              <section id="hero">
                <Hero />
              </section>
              <section id="about">
                <Home />
              </section>
              <section id="courses">
                <CoursesSection />
              </section>
              {/* ✅ Profile Section */}
              <section id="profile">
                <ProfileCard />
              </section>
              {/* ✅ Team Section */}
              <section id="team">
                <TeamSection />
              </section>
              <section id="trainer">
                <TrainerTeam />
              </section>
              <section id="footer">
                <Footer />
              </section>
            </div>
          }
        />

        {/* All Courses Page */}
        <Route path="/courses" element={<AllCourses />} />

        {/* Course Detail Page */}
        <Route path="/courses/:id" element={<CourseDetail />} />

        {/* ✅ Certificate Verification Page */}
        <Route path="/certificate" element={<CertificateVerification />} />

        {/* ✅ Contact Page */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
