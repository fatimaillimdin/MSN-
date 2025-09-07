/** @format */
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import bgImage from "../assets/hero-image.png";
import logo from "../assets/company-logo1.png";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          {/* Column 1 - Logo */}
          <div className="footer-col footer-logo">
            <img src={logo} alt="Company Logo" />
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#courses">Courses</a>
              </li>
              <li>
                <a href="#certificate">Certificate</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <h3>Contact</h3>
            <p>Email: msn.academy269@gmail.com</p>
            <p>Phone: +92 324 8290853</p>
            <p>Location: Karachi, Pakistan</p>
          </div>

          {/* Column 4 */}
          <div className="footer-col">
            <h3>Follow Us</h3>
            <div className="footer-social">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaLinkedinIn />
              </a>
              <a href="#">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MSN Academy. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Inline CSS */}
      <style>{`
        .footer {
          background: url(${bgImage}) no-repeat center top / cover;
          color: #fff;
          padding: 60px 10% 20px;
          margin-top: 0;
          background-size: cover;
          background-position: top;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          align-items: flex-start;
        }

        .footer-logo img {
          width: 160px;
          height: auto;
        }

        .footer-col h3 {
          font-size: 1.2rem;
          margin-bottom: 15px;
          color: #fff;
        }

        .footer-col p,
        .footer-col ul {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #eee;
        }

        .footer-col ul {
          list-style: none;
          padding: 0;
        }

        .footer-col ul li {
          margin: 8px 0;
        }

        .footer-col ul li a {
          text-decoration: none;
          color: #ddd;
          transition: color 0.3s ease;
        }

        .footer-col ul li a:hover {
          color: #fff;
        }

        .footer-social {
          display: flex;
          gap: 15px;
        }

        .footer-social a {
          color: #ddd;
          font-size: 1.2rem;
          transition: color 0.3s ease;
        }

        .footer-social a:hover {
          color: #fff;
        }

        .footer-bottom {
          margin-top: 30px;
          text-align: center;
          font-size: 0.9rem;
          color: #bbb;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: 15px;
        }

        /* Responsive Footer */
        @media (max-width: 1024px) {
          .footer-container {
            grid-template-columns: repeat(2, 1fr);
            text-align: center;
          }
          .footer-logo {
            justify-self: center;
          }
        }

        @media (max-width: 600px) {
          .footer-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-social {
            justify-content: center;
          }
          .footer-logo {
            justify-self: center;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
