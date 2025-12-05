import React from "react";
import "./scrollArrows.css";

export default function ScrollArrows({ scrollUp, scrollDown, showUp = false, showDown = false }) {
  return (
    <div className="scroll-arrows-wrapper">

      {showUp && (
        <button className="scroll-arrow arrow-up" onClick={scrollUp}>
          ↑
        </button>
      )}

      {showDown && (
        <button className="scroll-arrow arrow-down" onClick={scrollDown}>
          ↓
        </button>
      )}

    </div>
  );
}
