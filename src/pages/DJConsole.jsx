// DJConsole.jsx
import { useRef, useState, useEffect } from "react";
import Deck from "../components/Deck";
import Deck2 from "../components/Deck2";
import Mixer from "../components/Mixer";
import Sidebar from "../components/Sidebar";
import TrackList from "../components/TrackList";
import TrackInfo from "../components/TrackInfo";
import Sideview from "../components/Sideview";

export default function DJConsole() {
  // ---------------- Audio Context & Master Gain ----------------
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);

  // ---------------- Deck Gain Nodes ----------------
  const deckAGainRef = useRef(null);
  const deckBGainRef = useRef(null);

  // ---------------- Deck Audio Refs ----------------
  const deckARef = useRef(null);
  const deckBRef = useRef(null);

  // ---------------- Analysers ----------------
  const [analyserA, setAnalyserA] = useState(null);
  const [analyserB, setAnalyserB] = useState(null);

  // ---------------- Tracks ----------------
  const [songs, setSongs] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  // ---------------- EQ Refs ----------------
  const deckAEQ = useRef({ low: null, mid: null, high: null });
  const deckBEQ = useRef({ low: null, mid: null, high: null });

  // ---------------- Setup Audio Context ----------------
  useEffect(() => {
    if (!audioCtxRef.current) {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = audioCtx;

      // Master gain
      const masterGain = audioCtx.createGain();
      masterGain.gain.value = 1;
      masterGain.connect(audioCtx.destination);
      masterGainRef.current = masterGain;

      // Deck gains
      const deckAGain = audioCtx.createGain();
      const deckBGain = audioCtx.createGain();
      deckAGain.gain.value = 1;
      deckBGain.gain.value = 1;

      // Connect decks → master
      deckAGain.connect(masterGain);
      deckBGain.connect(masterGain);

      deckAGainRef.current = deckAGain;
      deckBGainRef.current = deckBGain;
    }
  }, []);

  // ---------------- Track Handlers ----------------
  const handleAddTracks = (newTracks) => {
    setTracks((prev) => {
      const filtered = newTracks.filter(
        (nt) => !prev.find((t) => t.name === nt.name)
      );
      return [...prev, ...filtered];
    });
  };

  const handleLoadTrack = (track) => setCurrentTrack(track);

  return (
    <div className="h-screen w-screen bg-black text-white flex flex-col">

      {/* 🔝 TOP: DECKS + MIXER */}
      <div className="grid grid-cols-1 xl:grid-cols-3 flex-1">
        {/* DECK A */}
        <div className="bg-gray-900 p-4">
          <Deck
            audioCtx={audioCtxRef.current}
            gainNodeRef={deckAGainRef}
            setAnalyser={setAnalyserA}
            tracks={tracks}
            onLoadTrack={handleLoadTrack}
            masterGainRef={masterGainRef}
            eqRefs={deckAEQ}
            audioRef={deckARef}
            outputNode={deckAGainRef.current}
          />
        </div>

        {/* MIXER */}
        <div className="bg-gray-950 p-2">
          <Mixer
            analyserA={analyserA}
            analyserB={analyserB}
            gainA={deckAGainRef.current}
            gainB={deckBGainRef.current}
            eqA={deckAEQ.current}
            eqB={deckBEQ.current}
            masterGainRef={masterGainRef}
            audioCtx={audioCtxRef.current}
          />
        </div>

        {/* DECK B */}
        <div className="bg-gray-900 p-4">
          <Deck2
            audioCtx={audioCtxRef.current}
            gainNodeRef={deckBGainRef}
            setAnalyser={setAnalyserB}
            tracks={tracks}
            onLoadTrack={handleLoadTrack}
            masterGainRef={masterGainRef}
            eqRefs={deckBEQ}
            audioRef={deckBRef}
            outputNode={deckBGainRef.current}
          />
        </div>
      </div>

      {/* 🔽 BOTTOM: FULL MUSIC BROWSER */}
      <div className="h-full grid grid-cols-2 xl:grid-cols-3 flex-1 border-t border-gray-800">
        <Sidebar onFilesLoaded={(newSongs) => setSongs((prev) => [...prev, ...newSongs])} />

        <TrackList
          songs={tracks}
          onAddTracks={handleAddTracks}
          onLoadTrack={handleLoadTrack}
        />

        <Sideview
          loadDeckA={(file) =>
            deckARef.current && (deckARef.current.src = URL.createObjectURL(file))
          }
          loadDeckB={(file) =>
            deckBRef.current && (deckBRef.current.src = URL.createObjectURL(file))
          }
        />

        <TrackInfo track={currentTrack} />
      </div>
    </div>
  );
}