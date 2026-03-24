import { useState, useRef, useEffect } from "react";

export default function EQKnob({ label, filter, min = -24, max = 12 }) {
  const [value, setValue] = useState(0);
  const startYRef = useRef(0);
  const startValueRef = useRef(0);

  useEffect(() => {
    if (filter) filter.gain.value = value;
  }, [value, filter]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    startYRef.current = e.clientY;
    startValueRef.current = value;

    document.body.style.cursor = "ns-resize";

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e) => {
    const delta = startYRef.current - e.clientY;
    const range = max - min;

    const sensitivity = e.shiftKey ? range / 300 : range / 120;

    let newValue = startValueRef.current + delta * sensitivity;
    newValue = Math.max(min, Math.min(max, newValue));

    setValue(newValue);
  };

  const handleMouseUp = () => {
    document.body.style.cursor = "default";
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
  };

  // Rotation (-135° → 135°)
  const angle = ((value - min) / (max - min)) * 270 - 135;

  return (
    <div className="flex flex-col items-center text-white select-none">

      <div
        onMouseDown={handleMouseDown}
        className="relative flex items-center justify-center"
        style={{ width: 60, height: 60 }}
      >
        {/* Knob body */}
        <div
          className="w-full h-full rounded-full shadow-inner"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #444, #111 70%)",
            border: "2px solid #222",
          }}
        />

        {/* Outer ring */}
        <div className="absolute w-full h-full rounded-full border border-gray-700" />

        {/* Indicator line */}
        {/* Indicator wrapper (handles rotation cleanly) */}
        <div
          className="absolute w-full h-full flex items-start justify-center"
          style={{
            transform: `rotate(${angle}deg)`,
          }}
        >
          {/* Indicator line */}
          <div
            className="w-1 h-5 rounded"
            style={{
              backgroundColor: "red",
              marginTop: "6px", // distance from center → adjust this
            }}
          />
        </div>

        {/* Center dot */}
        <div className="absolute w-2 h-2 bg-amber-300 rounded-full" />
      </div>

      <span className="text-xs mt-2">{label}</span>
      <span className="text-xs mt-1">{value.toFixed(1)} dB</span>
    </div>
  );
}