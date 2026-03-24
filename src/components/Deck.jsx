import { useRef, useState, useEffect } from "react";
import DeckDisplay from "./DeckDisplay";
import JogWheel from "./JogWheel";
import Volumefader from "./Volumefader";
import EQKnob from "./EQKnob";
import { detectBPM } from "../utils/bpmDetector";
import { FaPlay } from "react-icons/fa6";
import { IoMdPause } from "react-icons/io";
import { SlEarphones } from "react-icons/sl";

// 🔊 Import pad sounds
import sound1 from "../assets/sound1.mp3";
import sound2 from "../assets/sound2.mp3";
import sound3 from "../assets/sound3.mp3";
import sound4 from "../assets/sound4.mp3";
import sound5 from "../assets/sound5.mp3";
import sound6 from "../assets/sound6.mp3";
import sound7 from "../assets/sound7.mp3";
import sound8 from "../assets/sound8.wav";

export default function Deck({
  externalTrack,
  tracks,
  audioCtx,
  onLoadTrack,
  setAnalyser,
  gainNodeRef,
  masterGainRef,
  eqRefs,
}) {
  const audioRef = useRef(null);
  const sourceRef = useRef(null);
  const analyserRef = useRef(null);
  const deckGainRef = useRef(null);

  // ✅ Pad sounds (fixed: not recreated every render)
  const padBuffersRef = useRef([]);

  useEffect(() => {
    const loadPads = async () => {
      const sounds = [sound1, sound2, sound3, sound4, sound5, sound6, sound7, sound8];
      padBuffersRef.current = await Promise.all(
        sounds.map(async (url) => {
          const response = await fetch(url);
          const arrayBuffer = await response.arrayBuffer();
          return await audioCtx.decodeAudioData(arrayBuffer);
        })
      );
    };

    if (audioCtx) loadPads();
  }, [audioCtx]);

  const [trackName, setTrackName] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bpm, setBPM] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePads, setActivePads] = useState([]);
  const [activeButton, setActiveButton] = useState(null);

  // 🔁 Loop states
  const [isLooping, setIsLooping] = useState(false);
  const [loopStart, setLoopStart] = useState(null);
  const [loopEnd, setLoopEnd] = useState(null);
  const [isLoopActive, setIsLoopActive] = useState(false);

  const colors = [
    { bg: "bg-red-50", text: "text-black" },
    { bg: "bg-white", text: "text-black" },
    { bg: "bg-yellow-300", text: "text-black" },
    { bg: "bg-orange-600", text: "text-white" },
    { bg: "bg-blue-600", text: "text-white" },
  ];

  // ------------------------
  // 🎵 Audio setup
  // ------------------------
  useEffect(() => {
    if (!audioRef.current || !audioCtx || !masterGainRef?.current) return;

    const gain = audioCtx.createGain();
    deckGainRef.current = gain;
    if (gainNodeRef) gainNodeRef.current = gain;

    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyserRef.current = analyser;
    setAnalyser && setAnalyser(analyser);

    const lowEQ = audioCtx.createBiquadFilter();
    lowEQ.type = "lowshelf";
    lowEQ.frequency.value = 250;

    const midEQ = audioCtx.createBiquadFilter();
    midEQ.type = "peaking";
    midEQ.frequency.value = 1000;

    const highEQ = audioCtx.createBiquadFilter();
    highEQ.type = "highshelf";
    highEQ.frequency.value = 4000;

    if (eqRefs) {
      eqRefs.current.low = lowEQ;
      eqRefs.current.mid = midEQ;
      eqRefs.current.high = highEQ;
    }

    if (!sourceRef.current) {
      sourceRef.current = audioCtx.createMediaElementSource(audioRef.current);
    }

    sourceRef.current.connect(lowEQ);
    lowEQ.connect(midEQ);
    midEQ.connect(highEQ);
    highEQ.connect(gain);

    gain.connect(analyser);
    gain.connect(masterGainRef.current);

    return () => {
      try {
        sourceRef.current.disconnect();
        gain.disconnect();
        analyser.disconnect();
        lowEQ.disconnect();
        midEQ.disconnect();
        highEQ.disconnect();
      } catch { }
    };
  }, [audioCtx, masterGainRef]);

  // ------------------------
  // 🔄 Load track
  // ------------------------
  useEffect(() => {
    if (externalTrack) loadTrack(externalTrack);
  }, [externalTrack]);

  const loadTrack = async (track) => {
    if (!audioRef.current || !audioCtx) return;

    const file = track.file || track;
    const url = track.url || URL.createObjectURL(file);
    audioRef.current.src = url;
    setTrackName(file.name);

    audioRef.current.onloadedmetadata = () =>
      setDuration(audioRef.current.duration);

    try {
      if (audioCtx.state === "suspended") await audioCtx.resume();
      await audioRef.current.play();
      setIsPlaying(true);
    } catch { }

    try {
      const detected = await detectBPM(file);
      setBPM(detected);
    } catch { }

    onLoadTrack && onLoadTrack(track);
  };

  // ------------------------
  // ⏯ Controls
  // ------------------------
  const play = async () => {
    if (audioCtx.state === "suspended") await audioCtx.resume();
    await audioRef.current.play();
    setIsPlaying(true);
  };

  const pause = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const handlePlayPause = () => (isPlaying ? pause() : play());

  const handleSeek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // ------------------------
  // 🔊 Pads
  // ------------------------
const handlePadClick = (i) => {
  setActivePads((prev) => (prev.includes(i) ? prev : [...prev, i]));

  const buffer = padBuffersRef.current[i];
  if (buffer) {
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(deckGainRef.current); // use your deck’s gain
    source.start(); // instant playback
  }

  setTimeout(() => {
    setActivePads((prev) => prev.filter((p) => p !== i));
  }, 2000);
};

  // ------------------------
  // 🔁 Loop functions
  // ------------------------
  const toggleLoop = () => {
    const newState = !isLooping;
    setIsLooping(newState);
    if (audioRef.current) audioRef.current.loop = newState;
  };

  const loopLastSection = (seconds = 4) => {
    if (!audioRef.current) return;

    const end = audioRef.current.duration;
    const start = Math.max(0, end - seconds);

    setLoopStart(start);
    setLoopEnd(end);
    setIsLoopActive(true);

    audioRef.current.currentTime = start;
  };

  const setLoopIn = () => {
    if (!audioRef.current) return;
    setLoopStart(audioRef.current.currentTime);
  };

  const setLoopOut = () => {
    if (!audioRef.current) return;
    setLoopEnd(audioRef.current.currentTime);
    setIsLoopActive(true);
  };

  // ------------------------
  // 🎛 UI
  // ------------------------
  return (
    <div className="bg-gray-900 flex flex-col items-center rounded-xl gap-4 w-full">
      <DeckDisplay
        title={trackName}
        bpm={bpm}
        currentTime={currentTime}
        duration={duration}
        isPlaying={isPlaying}
        onSeek={handleSeek}
        onPlayPause={handlePlayPause}

        loopStart={loopStart}
        loopEnd={loopEnd}
        isLoopActive={isLoopActive}
      />

      <div className="flex items-center gap-13">
        <JogWheel audioRef={audioRef} tracks={tracks} onDropTrack={loadTrack} />

        <div className="flex items-center gap-10">
          <div className="flex flex-col items-center">
            <Volumefader gainNode={deckGainRef} />
            <SlEarphones className="-mt-8 text-sm" />
          </div>

          <div className="flex flex-col items-center">
            <Volumefader gainNode={deckGainRef} />
            <span className="-mt-8 text-sm">Vol</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 -ml-5 mt-4 items-center gap-2">

        {/* CUE */}
        <button
          onClick={() => setActiveButton("cue")}
          className={`font-bold rounded-sm w-17 h-10 ${activeButton === "cue"
            ? "bg-green-500 text-white"
            : "bg-gray-50 text-black"
            }`}
        >
          CUE
        </button>

        {/* PLAY */}
        <button
          onClick={() => {
            handlePlayPause();
            setActiveButton("play");
          }}
          className={`flex items-center justify-center rounded-sm w-17 h-10 ${activeButton === "play"
            ? "bg-green-500 text-white"
            : "bg-red-500/60 text-white"
            }`}
        >
          {isPlaying ? <IoMdPause /> : <FaPlay />}
        </button>

        {/* SYNC */}
        <button
          onClick={() => setActiveButton("sync")}
          className={`font-bold w-17 h-10 rounded-sm ${activeButton === "sync"
            ? "bg-green-500 text-white"
            : "bg-gray-50 text-black"
            }`}
        >
          SYNC
        </button>

        {/* LOOP TOGGLE */}
        <button
          onClick={toggleLoop}
          className={`w-17 h-10 rounded-sm ${isLooping ? "bg-green-500 text-white" : "bg-gray-50 text-black"
            }`}
        >
          LOOP
        </button>

        {/* LOOP IN */}
        <button
          onClick={setLoopIn}
          className={`px-3 py-1 rounded ${loopStart !== null
            ? "bg-green-500 text-white"
            : "bg-gray-200 text-black"
            }`}
        >
          IN
        </button>

        {/* LOOP OUT */}
        <button
          onClick={setLoopOut}
          className={`px-3 py-1 rounded ${loopEnd !== null
            ? "bg-green-500 text-white"
            : "bg-gray-200 text-black"
            }`}
        >
          OUT
        </button>

        {/* EXIT LOOP */}
        <button
          onClick={() => {
            setIsLoopActive(false);
            setLoopStart(null);
            setLoopEnd(null);
          }}
          className={`px-3 py-1 rounded ${!isLoopActive
            ? "bg-green-500 text-white"
            : "bg-red-400 text-white"
            }`}
        >
          EXIT
        </button>

        {/* LAST 4s */}
        <button
          onClick={() => loopLastSection(4)}
          className={`px-3 py-1 rounded ${isLoopActive
            ? "bg-green-500 text-white"
            : "bg-blue-400 text-white"
            }`}
        >
          LAST 4s
        </button>

      </div>

      <div className="grid grid-cols-4 -ml-8 my-3 gap-2">
        {[...Array(8)].map((_, i) => {
          const isActive = activePads.includes(i);
          const baseColor = colors[i % colors.length];
          const padColor = isActive ? "blink-green" : `${baseColor.bg} ${baseColor.text}`;

          return (
            <button
              key={i}
              onClick={() => handlePadClick(i)}
              className={`h-12 w-19 rounded-lg ${padColor}`}
            >
              Pattern {i + 1}
            </button>
          );
        })}
      </div>

      {/* ✅ SINGLE audio element (fixed) */}
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (!audioRef.current) return;

          const current = audioRef.current.currentTime;
          setCurrentTime(current);

          if (
            isLoopActive &&
            loopStart !== null &&
            loopEnd !== null &&
            current >= loopEnd
          ) {
            audioRef.current.currentTime = loopStart + 0.01;
          }
        }}
      />
    </div>
  );
}