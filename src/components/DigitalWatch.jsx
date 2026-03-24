import { useState, useEffect } from "react"

export default function DigitalWatch() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000) // update every second
    return () => clearInterval(interval)
  }, [])

  // Format time as HH:MM:SS
  const formatTime = (t) => {
    const hours = t.getHours().toString().padStart(2, "0")
    const minutes = t.getMinutes().toString().padStart(2, "0")
    const seconds = t.getSeconds().toString().padStart(2, "0")
    return `${hours}:${minutes}:${seconds}`
  }

  return (
    <div className="w-full h-10 flex items-center justify-center">
      <div className="text-red-800 digital-font Prop Double text-4xl">
        {formatTime(time)}
      </div>
    </div>
  )
}