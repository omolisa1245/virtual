import { useRef, useState } from "react";
import scratch2 from "../assets/scratch2.png"; // your original image
import scratchSoundFile from "../assets/scratchSoundFile.wav"; // add a scratch sound in assets

export default function JogWheel({ audioRef, tracks, onDropTrack }) {
  const [rotation, setRotation] = useState(0);
  const [isTouching, setIsTouching] = useState(false);
  const lastX = useRef(0);

  // Scratch sound
  const scratchSound = useRef(new Audio(scratchSoundFile));
  scratchSound.current.loop = true; // loop so it plays continuously while scratching

  const handleMouseDown = (e) => {
    setIsTouching(true);
    lastX.current = e.clientX;

    if (audioRef.current) audioRef.current.pause();

    // Start scratch sound
    scratchSound.current.currentTime = 0;
    scratchSound.current.play();
  };

  const handleMouseMove = (e) => {
    if (!isTouching) return;

    const delta = e.clientX - lastX.current;
    lastX.current = e.clientX;

    // Rotate the wheel
    setRotation((prev) => prev + delta * 0.7);

    // Move track for scratch effect
    if (audioRef.current) {
      audioRef.current.currentTime += delta * 0.003; // adjust sensitivity if needed
    }

    // Adjust scratch sound speed based on delta
    scratchSound.current.playbackRate = Math.min(Math.max(Math.abs(delta) * 0.1, 0.5), 3);
  };

  const handleMouseUp = () => {
    setIsTouching(false);

    // Stop scratch sound
    scratchSound.current.pause();
    scratchSound.current.currentTime = 0;

    if (audioRef.current) audioRef.current.play();
  };

  // Drag-and-drop handlers
  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e) => {
    e.preventDefault();
    const index = e.dataTransfer.getData("trackIndex");
    if (index === "") return;

    const track = tracks[Number(index)];
    if (track) onDropTrack(track); // load track into deck
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="
        w-56
        h-56
        rounded-full
        border-[10px]
        border-gray-800
        overflow-hidden
        cursor-grab
        shadow-2xl
      "
    >
      <img
        src={scratch2}
        alt="vinyl"
        draggable="false"
        className="w-full h-full object-cover"
        style={{ transform: `rotate(${rotation}deg)` }}
      />
    </div>
  );
}