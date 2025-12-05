import React from "react";
import { useNavigate } from "react-router-dom";
import ScrollArrows from "../components/ScrollArrows";
import "./Projects.css";

export default function Projects() {
  const navigate = useNavigate();

  const goUp = () => navigate("/skills");
  const goDown = () => navigate("/contact");

  return (
    <div className="projects-section">
      {/* Up Arrow */}
      <ScrollArrows showUp={true} scrollUp={goUp} />

      {/* CONTENT CENTERED BETWEEN ARROWS */}
      <div className="projects-wrapper">
        <h1 className="projects-title">PROJECTS</h1>

        <div className="project-block">
          <h2 className="project-name">⚡ EV Charging Station</h2>
          <p className="project-desc">
            A platform enabling users to locate nearby EV charging stations,
            book slots, and manage charging sessions.
          </p>
          <a
            className="project-link"
            href="https://github.com/sanchetkuchanwar2nbnsticcomp-jpg/EV-Charging-Station/tree/master"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Here
          </a>
        </div>

        <div className="project-block">
          <h2 className="project-name">🤖 Chat-AI</h2>
          <p className="project-desc">
            An intelligent AI-powered assistant with a modern UI and smart response generation.
          </p>
          <a
            className="project-link"
            href="https://github.com/sanchetkuchanwar2nbnsticcomp-jpg/Chat-ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Here
          </a>
        </div>
      </div> {/* ✅ THIS WAS MISSING */}

      {/* Down Arrow */}
      <ScrollArrows showDown={true} scrollDown={goDown} />
    </div>
  );
}
