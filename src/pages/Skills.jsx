import React from "react";
import ScrollArrows from "../components/ScrollArrows";
import { useNavigate } from "react-router-dom";
import "./skills.css";

export default function Skills() {
  const navigate = useNavigate();

  return (
    <div className="skills-bg">

      {/* NAVIGATION ARROWS */}
      <ScrollArrows
        showUp={true}
        showDown={true}
        scrollUp={() => navigate("/about")}
        scrollDown={() => navigate("/projects")}
      />

      <div className="skills-content">

        <h1 className="skills-title">FORGED SKILLS</h1>

        <p className="skills-subtitle">
          Knowledge carved into experience. Craft refined through discipline.
        </p>

        <ul className="skill-list">
          <li><span>📜</span> JavaScript — Flowing like ink, precise yet expressive.</li>
          <li><span>⚙️</span> React — Interfaces shaped with clarity and intent.</li>
          <li><span>🛡️</span> Java / Spring Boot — Reliable foundations built for endurance.</li>
          <li><span>📘</span> SQL & Databases — Data structured like a well-kept tome.</li>
          <li><span>🔗</span> JSP & Servlets — Logic and presentation woven together.</li>
        </ul>

      </div>

    </div>
  );
}
