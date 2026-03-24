import { useRef, useState } from "react";
import slide from "../assets/slide.png";

export default function Volume({
  label,
  color = "red",
  gainNode,
  audioCtx
}) {
  const [value, setValue] = useState(100);
  const containerRef = useRef(null);

  // ✅ Clamp for safety
  const clampedValue = Math.max(0, Math.min(100, value));

  const updateValueFromPosition = (clientY) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const trackTop = rect.top;
    const trackBottom = rect.bottom;

    let newValue =
      ((trackBottom - clientY) / (trackBottom - trackTop)) * 100;

    // 🎯 Add analog curve (more natural feel)
    newValue = Math.pow(newValue / 100, 1.2) * 100;

    // 🎯 Snap to center (pro feel)
    if (Math.abs(newValue - 50) < 2) {
      newValue = 50;
    }

    newValue = Math.max(0, Math.min(100, newValue));
    setValue(newValue);

    // 🎧 Smooth gain change
    if (gainNode?.current && audioCtx?.current) {
      const gainValue = newValue / 100;
      const now = audioCtx.current.currentTime;

      gainNode.current.gain.setValueAtTime(
        gainNode.current.gain.value,
        now
      );

      gainNode.current.gain.linearRampToValueAtTime(
        gainValue,
        now + 0.1
      );
    }
  };

  const handleMouseDown = (e) => {
    updateValueFromPosition(e.clientY);

    const handleMouseMove = (e) => {
      updateValueFromPosition(e.clientY);
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div className="flex flex-col mt-6 items-center">
      {/* Label */}
      <span className="text-xs mb-2 text-white">{label}</span>

      {/* Outer Panel */}
      <div className="relative h-64 w-20 bg-gray-900 flex items-center justify-center shadow-lg">

        {/* Inner Track */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          className="relative h-[90%] w-12 bg-gray-800 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          {/* Track line */}
          <div className="absolute h-[90%] w-2 bg-black"></div>

          {/* 🔴 Level Bar */}
          <div
            className="absolute w-2 rounded-full transition-all duration-150"
            style={{
              height: `${clampedValue}%`,
              bottom: 0,
              backgroundColor: color,
            }}
          />

          {/* 🎚 KNOB */}
          <div
            className="absolute z-50 w-full flex items-center justify-center pointer-events-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)]"
            style={{
              bottom: `${clampedValue}%`,
              left: "50%",
              transform: "translate(-50%, 53%)",
            }}
          >
            <img
              src={slide}
              alt="knob"
              className="w-190 h-190 -ml-1.5 object-contain transition-all duration-75 ease-out"
            />
          </div>
        </div>

        {/* dB Scale */}
        <div className="absolute right-1 top-7 h-[85%] flex flex-col justify-between text-[10px] text-gray-300">
          {["+10", "5", "0", "-5"].map((dB, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-2 h-[1px] bg-gray-400"></div>
              <span>{dB}</span>
            </div>
          ))}
        </div>

        {/* Tick marks */}
        <div className="absolute left-1 top-7 h-[85%] flex flex-col justify-between">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-2 h-[2px] bg-gray-500"></div>
          ))}
        </div>
      </div>
    </div>
  );
}