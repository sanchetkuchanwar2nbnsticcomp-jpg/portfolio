import { useState, useEffect } from "react";

export default function useCursorPosition() {
  const [cursorPos, setCursorPos] = useState({ x: -9999, y: -9999 });

  useEffect(() => {
    function handleMove(e) {
      setCursorPos({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return cursorPos;
}
