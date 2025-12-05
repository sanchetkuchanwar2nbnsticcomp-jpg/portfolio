import React from "react";
import "./dragon.css";
import dragonImage from "../assets/dragon4.webp";
import ScrollArrows from "../components/ScrollArrows";
import { useNavigate } from "react-router-dom";
export default function DragonLair() {
  const navigate = useNavigate();
  const goToAbout = () => {
    navigate("/about");
  };
  return (
    <div className="dragon-page">
      {" "}
      <img src={dragonImage} className="dragon-bg" alt="dragon" />{" "}
      <div className="dragon-overlay"></div>{" "}
      <div className="dragon-content">
        {" "}
        <h1 className="dragon-title">
          {" "}
          THE <br /> DEVELOPER’S <br /> LAIR{" "}
        </h1>{" "}
        <p className="dragon-subtitle">
          {" "}
          Crafting code. Forging experiences. Mastering what others fear.{" "}
        </p>{" "}
      </div>{" "}
      {/* DOWN ARROW ONLY */}{" "}
      <ScrollArrows showUp={false} showDown={true} scrollDown={goToAbout} />{" "}
    </div>
  );
}
