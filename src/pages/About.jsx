import React from "react";
import ScrollArrows from "../components/ScrollArrows";
import "./about.css";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="about-bg">

      <ScrollArrows
        showUp={true}
        showDown={true}
        scrollUp={() => navigate("/")}
        scrollDown={() => navigate("/skills")}
      />

      <div className="about-content">
        <h1 className="about-title">ABOUT THE DEVELOPER</h1>

        <p className="about-subtitle">
          A craftsman of code. A seeker of knowledge. Forging digital experiences
          that echo with purpose and precision.
        </p>

        <p className="about-text">
          I am a developer who thrives in the shadows where ideas ignite.
          I build systems, interfaces, and digital experiences that are elegant,
          powerful, and crafted with intention.

          <br /><br />

          Every project is a new lair — a place to challenge limits, push
          boundaries, and master what others fear.
        </p>
      </div>

    </div>
  );
}
