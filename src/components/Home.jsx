/** @format */
import React from "react";
import "../App.css";
import teamImage from "../assets/team.png";

export const Home = () => {
  return (
    <div className="home-container">
      {/* ================= About Section ================= */}
      <section id="about" className="about-section">
        {/* Left Column - Text */}
        <div className="about-text">
          <h2>Empower Your Future with MSN Academy</h2>
          <p>
            MSN Academy strives to be a leading nation-building institution,
            equipping individuals with in-demand tech skills, an innovative
            mindset, and the drive to shape Pakistan’s future and beyond.
          </p>
          <p>
            We deliver high-quality, affordable education that bridges the gap
            between academia and industry, producing job-ready professionals
            through hands-on learning, expert mentorship, and real-world
            projects.
          </p>
          <p>
            Guided by our core values of integrity and transparency, innovation
            and excellence, student-centric growth, diversity and inclusion, and
            empowerment through knowledge, we are committed to developing
            skilled, confident, and future-ready leaders.
          </p>
          <button
            className="learn-more-btn"
            onClick={() =>
              window.open(
                "https://youtube.com/playlist?list=PLZbMaGH5VmjXJXvoMK4LHcZGq83pLAM1A&si=4D3rH",
                "_blank"
              )
            }
          >
            Learn More
          </button>
        </div>

        {/* Right Column - Image */}
        <div className="about-image">
          <img src={teamImage} alt="MSN Academy Team" />
        </div>
      </section>
    </div>
  );
};
