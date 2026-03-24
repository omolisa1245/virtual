import { useState,useEffect } from "react";

export default function TrackList({ songs = [], onAddTracks, onLoadTrack }) {

  const [tracklist, setTracklist] = useState([]);

  useEffect(() => {
    localStorage.setItem("tracklist", JSON.stringify(tracklist));
  }, [tracklist]);

  useEffect(() => {
    const saved = localStorage.getItem("tracklist");
    if (saved) {
      setTracklist(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("playlist", JSON.stringify(tracklist));
  }, [tracklist]);

  const handleDrop = (e) => {
    e.preventDefault();
    const files = [...e.dataTransfer.files];

    const newTracks = files.map(file => ({
      name: file.name,
      file,
      url: URL.createObjectURL(file),
    }));

    onAddTracks && onAddTracks(newTracks);
  };

  return (
    <div
      className="flex flex-col w-full h-full"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {/* Search */}
      <div className="p-2 bg-gray-900 border-b border-gray-900">
        <input
          className="w-full bg-gray-950 border border-gray-900 p-1 text-sm"
          placeholder="Search tracks..."
        />
      </div>

      {/* Track List */}
      <div className="flex-1 bg-black text-gray-300 p-2 overflow-y-auto">
        <div className="text-xs text-gray-500 mb-2">
          TRACKS ({songs.length})
        </div>

        {songs.length === 0 && <div className="text-gray-600 text-sm">No songs loaded</div>}

        {songs.map((song, index) => (
          <div
            key={index}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("trackIndex", index); // index in parent tracks array
              e.dataTransfer.effectAllowed = "move";
            }}
            onClick={() => onLoadTrack && onLoadTrack(song)}
            className="p-2 border-b border-gray-800 hover:bg-gray-800 cursor-pointer"
          >
            🎵 {song.name}
          </div>
        ))}
      </div>
    </div>
  );
}