import { useRef, useState } from "react";
import cross from "../assets/cross.png";

export default function Crossfader({ deckAGain, deckBGain }) {
  const trackRef = useRef(null);
  const [position, setPosition] = useState(0.5);

  // Update gains based on slider position
  const updateCrossfader = (value) => {
    // Clamp 0 → 1
    value = Math.min(Math.max(value, 0), 1);
    setPosition(value);

    if (!deckAGain || !deckBGain) return;

    // Equal power curve (smooth fade)
    const gainA = Math.cos(value * 0.5 * Math.PI);
    const gainB = Math.cos((1 - value) * 0.5 * Math.PI);

    deckAGain.gain.value = gainA;
    deckBGain.gain.value = gainB;
  };

  const handleDrag = (e) => {
    const rect = trackRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    updateCrossfader(x);
  };

  const startDrag = () => {
    window.addEventListener("mousemove", handleDrag);
    window.addEventListener("mouseup", stopDrag);
  };

  const stopDrag = () => {
    window.removeEventListener("mousemove", handleDrag);
    window.removeEventListener("mouseup", stopDrag);
  };

  return (
    <div className="w-full flex my-6 justify-center py-6">
      <div
        ref={trackRef}
        className="relative w-[350px] h-2 rounded"
        style={{
          background: "linear-gradient(to bottom, #111, #000)",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.8)",
        }}
      >
        <img
          src={cross}
          onMouseDown={startDrag}
          draggable={false}
          style={{
            left: `${position * 100}%`,
            top: "50%",
            transform: "translate(-50%, -50%)",
            position: "absolute",
            width: "70px",
            height: "110px",
            cursor: "pointer",
            userSelect: "none",

            // 🔥 Add depth
            filter: "drop-shadow(0px 6px 8px rgba(0,0,0,0.6))",
          }}
        />
      </div>
    </div>
  );
}