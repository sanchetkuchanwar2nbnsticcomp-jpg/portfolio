import React from "react";
import { useNavigate } from "react-router-dom";
import ScrollArrows from "../components/ScrollArrows";
import "./contact.css";

export default function Contact() {
  const navigate = useNavigate();

  const goUp = () => navigate("/projects");

  return (
    <div className="contact-section">
      
      {/* Up Arrow */}
      <ScrollArrows showUp={true} scrollUp={goUp} />

      {/* Title */}
      <h1 className="contact-title">CONTACT</h1>
      <p className="contact-sub">Get in Touch</p>

      {/* Contact Card */}
      <div className="contact-card">

        <div className="contact-row">
          <strong>Name:</strong>
          <span>Sanchet Kuchanwar</span>
        </div>

        <div className="contact-row">
          <strong>Email:</strong>
          <a href="mailto:kuchanwarsanchet@gmail.com">
            kuchanwarsanchet@gmail.com
          </a>
        </div>

        <div className="contact-row">
          <strong>Phone:</strong>
          <a href="tel:+918446592672">+91 8446592672</a>
        </div>

        <div className="contact-row">
          <strong>LinkedIn:</strong>
          <a
            href="https://www.linkedin.com/in/sanchet-kuchanwar-356510230/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Here
          </a>
        </div>

        <div className="contact-row">
          <strong>GitHub:</strong>
          <a
            href="https://github.com/sanchetkuchanwar2nbnsticcomp-jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Here
          </a>
        </div>

        <div className="contact-row">
          <strong>Resume:</strong>
          <a
            href="https://drive.google.com/file/d/10YY5E4noSoIpM6oBlmBqGSrK-0IlQ4fy/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume
          </a>
        </div>

      </div>
    </div>
  );
}
