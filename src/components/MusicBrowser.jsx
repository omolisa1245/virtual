import React, { useState } from 'react'
import Sidebar from "./Sidebar";
import TrackList from "./TrackList";
import TrackInfo from "./TrackInfo";
import Sideview from "./Sideview";

export default function MusicBrowser() {

  const [songs, setSongs] = useState([])
  const [currentTrack, setCurrentTrack] = useState(null)
  const [deckA, setDeckA] = useState(null)
  const [deckB, setDeckB] = useState(null)

  return (
    <div className="flex h-120  bg-black text-white">

      <Sidebar onFilesLoaded={(newSongs) =>
        setSongs(prev => [...prev, ...newSongs])
      } />

      <TrackList
        songs={songs}
        onLoadTrack={(song) => setCurrentTrack(song)}
      />
      <Sideview loadDeckA={setDeckA}
        loadDeckB={setDeckB} />

      <TrackInfo />

    </div>
  );

}