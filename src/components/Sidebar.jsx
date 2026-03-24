import { useState, useRef } from "react"
import { ChevronRight, ChevronDown } from "lucide-react"

export default function Sidebar({ onFilesLoaded }) {

  const [open, setOpen] = useState({
    local: true,
    online: false,
    lists: false,
  })

  // 🔹 Refs
  const fileRef = useRef(null)
  const folderRef = useRef(null)
  const videoRef = useRef(null)

  const toggle = (key) => {
    setOpen(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  // 🎵 AUDIO FILES
  const openFiles = () => fileRef.current?.click()

  const handleFiles = (e) => {
    const files = Array.from(e.target.files)

    const songs = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file
    }))

    onFilesLoaded && onFilesLoaded(songs)
  }

  // 💽 FOLDER (DRIVES / DESKTOP)
  const openFolder = () => folderRef.current?.click()

  const handleFolder = (e) => {
    const files = Array.from(e.target.files)

    console.log("All folder files:", files)

    // ✅ Better filter (handles missing file.type)
    const audioFiles = files.filter(file =>
      file.type.startsWith("audio/") ||
      file.name.match(/\.(mp3|wav|ogg|flac)$/i)
    )

    console.log("Filtered audio files:", audioFiles)

    const songs = audioFiles.map(file => ({
      name: file.name,
      path: file.webkitRelativePath,
      url: URL.createObjectURL(file),
      file
    }))

    console.log("Final songs:", songs)

    onFilesLoaded && onFilesLoaded(songs)
  }

  // 🎬 VIDEO FILES
  const openVideos = () => videoRef.current?.click()

  const handleVideos = (e) => {
    const files = Array.from(e.target.files)

    const videos = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file,
      type: "video"
    }))

    onFilesLoaded && onFilesLoaded(videos)
  }

  return (
    <div className="w-64 h-full bg-gray-900 text-gray-300 border-r border-gray-800 p-2 text-sm">

      {/* 🔒 Hidden Inputs */}
      <input
        ref={fileRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleFiles}
        hidden
      />

      <input
        ref={folderRef}
        type="file"
        multiple
        webkitdirectory=""
        directory=""
        onChange={handleFolder}
        hidden
      />

      <input
        ref={videoRef}
        type="file"
        accept="video/*"
        multiple
        onChange={handleVideos}
        hidden
      />

      {/* LOCAL MUSIC */}
      <div>
        <div
          onClick={() => toggle("local")}
          className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-800 rounded"
        >
          {open.local ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span>Local Music</span>
        </div>

        {open.local && (
          <div className="ml-6 space-y-1">

            {/* 🎵 MUSIC */}
            <div
              onClick={openFiles}
              className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer"
            >
              🎵 Music
            </div>

            {/* 🎬 VIDEOS */}
            <div
              onClick={openVideos}
              className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer"
            >
              🎬 Videos
            </div>

            {/* 💽 DRIVES */}
            <div
              onClick={openFolder}
              className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer"
            >
              💽 Drives
            </div>

            {/* 🖥 DESKTOP (same as folder access) */}
            <div
              onClick={openFolder}
              className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer"
            >
              🖥 Desktop
            </div>

            <div className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer">
              🎛 Sampler
            </div>

            <div className="flex items-center gap-2 p-1 hover:bg-gray-800 rounded cursor-pointer">
              📀 CDJ Export
            </div>

          </div>
        )}
      </div>

      {/* ONLINE MUSIC */}
      <div className="mt-2">
        <div
          onClick={() => toggle("online")}
          className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-800 rounded"
        >
          {open.online ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span>Online Music</span>
        </div>

        {open.online && (
          <div className="ml-6 space-y-1">
            <div className="p-1 hover:bg-gray-800 rounded cursor-pointer">🌐 SoundCloud</div>
            <div className="p-1 hover:bg-gray-800 rounded cursor-pointer">☁️ CloudDrive</div>
          </div>
        )}
      </div>

      {/* IDEAS */}
      <div className="mt-2 p-2 hover:bg-gray-800 rounded cursor-pointer">
        💡 Ideas
      </div>

      {/* ITEMS */}
      <div className="mt-1 p-2 hover:bg-gray-800 rounded cursor-pointer">
        🟪 Items
      </div>

      {/* MY LISTS */}
      <div className="mt-2">
        <div
          onClick={() => toggle("lists")}
          className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-800 rounded"
        >
          {open.lists ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span>My Lists</span>
        </div>

        {open.lists && (
          <div className="ml-6 space-y-1">
            <div className="p-1 hover:bg-gray-800 rounded cursor-pointer">❤️ Favorites</div>
            <div className="p-1 hover:bg-gray-800 rounded cursor-pointer">🔥 Top Tracks</div>
          </div>
        )}
      </div>

    </div>
  )
}