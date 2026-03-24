import { useState, useEffect } from "react";
import DigitalWatch from "./DigitalWatch";

export default function DeckDisplay({
  title,
  bpm,
  currentTime,
  duration,
  onSeek,
  isPlaying,
  onPlayPause,
  loopStart,
  loopEnd,
  isLoopActive,
}) {
  const remaining = (duration || 0) - (currentTime || 0);

  const formatTime = (t) => {
    if (!t) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const [activePads, setActivePads] = useState([]);

  // 🎨 Color animation set
  const colors = [
    {
      bg: "bg-yellow-100",
      shadow: "shadow-[0_0_15px_rgba(255,255,0,0.7)]",
      text: "text-black",
    },
    {
      bg: "bg-green-200",
      shadow: "shadow-[0_0_15px_rgba(255,0,0,0.7)]",
      text: "text-black",
    },
    {
      bg: "bg-blue-100",
      shadow: "shadow-[0_0_15px_rgba(0,0,255,0.7)]",
      text: "text-black",
    },
  ];

  const [colorIndex, setColorIndex] = useState(0);

  // 🔁 Animate top display
  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const togglePad = (index) => {
    setActivePads((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const handleDrag = (e) => {
    const value = Number(e.target.value);
    onSeek && onSeek(value);
  };

  return (
    <div className="w-full">
      {/* 🔥 TOP DISPLAY NOW HAS COLOR EFFECT */}
      <div
        className={`
          w-[80%] h-40  ml-12  rounded-xl p-3 font-mono transition-all duration-300
          ${colors[colorIndex].bg}
          ${colors[colorIndex].shadow}
          ${colors[colorIndex].text}
        `}
      >
        <div className="text-sm truncate">
          {title || "No Track Loaded"}
        </div>


        <div className="flex justify-between mt-2 text-xs">
          <span>BPM: {bpm || "--"}</span>
          <span>
            {formatTime(currentTime)} / -{formatTime(remaining)}
          </span>
        </div>

        <DigitalWatch />

        {/* Slider */}
        <input
          type="range"
          min={0}
          max={duration || 1}
          step="0.01"
          value={currentTime || 0}
          onChange={handleDrag}
          onMouseDown={(e) => e.stopPropagation()}
          onMouseUp={(e) => e.stopPropagation()}
          className="w-full mt-5 h-2 custom-slider"
        />


        <div className="text-xs mt-1 text-green-400">
          {isLoopActive && loopStart !== null && loopEnd !== null && (
            <span>
              LOOP: {loopStart.toFixed(1)}s → {loopEnd.toFixed(1)}s
            </span>
          )}
        </div>
      </div>


    </div>
  );
}