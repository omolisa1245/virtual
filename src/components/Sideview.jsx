import { useState, useRef } from "react"

export default function Sideview({ loadDeckA, loadDeckB }) {

  const [folderTree, setFolderTree] = useState({})
  const [currentFiles, setCurrentFiles] = useState([])
  const [selectedTrack, setSelectedTrack] = useState(null)
  const [search, setSearch] = useState("")
  const [trackMeta, setTrackMeta] = useState({}) // ✅ duration store

  const folderRef = useRef(null)

  const openFolder = () => folderRef.current?.click()

  // ✅ AUDIO FILTER
  const isAudio = (file) => {
    return (
      file.type?.startsWith("audio/") ||
      /\.(mp3|wav|ogg|flac|aac)$/i.test(file.name)
    )
  }

  // ✅ BUILD TREE
  const buildTree = (files) => {
    const tree = {}

    files.forEach(file => {
      const path = file.webkitRelativePath || file.name
      const parts = path.split("/")

      let current = tree

      parts.forEach((part, i) => {
        if (i === parts.length - 1) {
          current[part] = file
        } else {
          current[part] = current[part] || {}
          current = current[part]
        }
      })
    })

    return tree
  }

  // ✅ GET DURATION
  const getAudioDuration = async (file) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()

    const arrayBuffer = await file.arrayBuffer()
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)

    return audioBuffer.duration
  }

  // ✅ FORMAT TIME
  const formatTime = (sec) => {
    if (!sec) return "--:--"

    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60)

    return `${m}:${s.toString().padStart(2, "0")}`
  }

  // ✅ LOAD FOLDER
  const handleFolder = async (e) => {

    const allFiles = Array.from(e.target.files)
    const audioFiles = allFiles.filter(isAudio)

    setFolderTree(buildTree(audioFiles))
    setCurrentFiles(audioFiles)

    // 🔥 LOAD DURATION FOR EACH TRACK
    audioFiles.forEach(async (file) => {

      const duration = await getAudioDuration(file)

      setTrackMeta(prev => ({
        ...prev,
        [file.name]: {
          duration
        }
      }))

    })
  }

  // ✅ OPEN FOLDER FILES
  const openFolderFiles = (node) => {

    const files = []

    const walk = (obj) => {
      Object.values(obj).forEach(val => {
        if (val instanceof File) files.push(val)
        else walk(val)
      })
    }

    walk(node)
    setCurrentFiles(files)
  }

  // ✅ RENDER TREE
  const renderTree = (tree) => {
    return Object.entries(tree).map(([name, value]) => {

      if (value instanceof File) return null

      return (
        <div key={name} className="ml-2">

          <div
            onClick={() => openFolderFiles(value)}
            className="cursor-pointer text-yellow-400 hover:text-yellow-300"
          >
            📁 {name}
          </div>

          {renderTree(value)}

        </div>
      )
    })
  }

  // ✅ SEARCH
  const filteredTracks = currentFiles.filter(file =>
    file.name.toLowerCase().includes(search.toLowerCase())
  )

  return (

    <div className="w-[60rem] h-full bg-gray-950 text-white flex flex-col">

      {/* HEADER */}
      <div className="p-3 border-b border-gray-800 font-semibold">
        DJ LIBRARY
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search tracks..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="p-2 bg-gray-900 outline-none text-sm"
      />

      {/* INPUT */}
      <input
        ref={folderRef}
        type="file"
        webkitdirectory=""
        multiple
        onChange={handleFolder}
        hidden
      />

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT: FOLDERS */}
        <div className="w-1/3 border-r border-gray-800 overflow-y-auto p-2">

          <div
            onClick={openFolder}
            className="cursor-pointer mb-2 text-cyan-400"
          >
            💽 Import Folder
          </div>

          {Object.keys(folderTree).length === 0 && (
            <p className="text-gray-500 text-xs">
              No folder loaded
            </p>
          )}

          {renderTree(folderTree)}

        </div>

        {/* RIGHT: TRACK TABLE */}
        <div className="w-2/3 overflow-y-auto text-xs">

          {/* HEADER */}
          <div className="grid grid-cols-3 bg-gray-900 p-2 sticky top-0">
            <span>Title</span>
            <span>Duration</span>
            <span>BPM</span>
          </div>

          {/* EMPTY */}
          {filteredTracks.length === 0 && (
            <div className="text-center text-gray-500 mt-6">
              No tracks found
            </div>
          )}

          {/* TRACKS */}
          {filteredTracks.map((file, i) => (

            <div
              key={i}
              onClick={() => {
                setSelectedTrack(file.name)
                loadDeckA && loadDeckA(file)
              }}
              onContextMenu={(e) => {
                e.preventDefault()
                loadDeckB && loadDeckB(file)
              }}
              className={`
                grid grid-cols-3 p-2 cursor-pointer
                ${selectedTrack === file.name ? "bg-cyan-700" : "hover:bg-gray-800"}
              `}
            >

              <span className="truncate">{file.name}</span>

              {/* ✅ REAL DURATION */}
              <span>
                {formatTime(trackMeta[file.name]?.duration)}
              </span>

            

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}