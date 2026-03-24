import { useRef, useState } from "react"

export default function Volumefader({ gainNode }) {
  const trackRef = useRef(null)
  const [position, setPosition] = useState(0) // top = full volume

  const updateVolume = (y) => {
    const value = Math.min(Math.max(y, 0), 1)

    // invert (top = loud, bottom = silent)
    const volume = 1 - value

    setPosition(value)

    if (gainNode?.current) {
      gainNode.current.gain.value = volume
    }
  }

  const handleDrag = (e) => {
    const rect = trackRef.current.getBoundingClientRect()
    const y = (e.clientY - rect.top) / rect.height
    updateVolume(y)
  }

  const startDrag = () => {
    window.addEventListener("mousemove", handleDrag)
    window.addEventListener("mouseup", stopDrag)
  }

  const stopDrag = () => {
    window.removeEventListener("mousemove", handleDrag)
    window.removeEventListener("mouseup", stopDrag)
  }

  return (
    <div className="h-[250px] flex justify-center items-center">
      <div ref={trackRef} className="relative w-4 h-[150px] bg-black rounded">
        <div
          onMouseDown={startDrag}
          style={{ top: `${position * 100}%` }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black rounded cursor-pointer border border-gray-800 flex items-center justify-center"
        >
          <div className="flex flex-col gap-1">
            <div className="w-6 h-0.5 bg-sky-400 rounded"></div>
            <div className="w-5 ml-0.5 h-0.5 bg-sky-400 rounded"></div>
            <div className="w-6 h-0.5 bg-sky-400 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  )
}