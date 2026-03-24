import { useEffect, useRef } from "react"
import WaveSurfer from "wavesurfer.js"

function generateBeatGrid(bpm,duration){

  const secondsPerBeat = 60 / bpm

  const beats = []

  for(let t = 0; t < duration; t += secondsPerBeat){
    beats.push(t)
  }

  return beats

}

export default function Waveform({ audioUrl }) {

  const waveformRef = useRef(null)
  const waveSurferRef = useRef(null)

  useEffect(() => {

    if (!audioUrl) return

    waveSurferRef.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: "#4ade80",
      progressColor: "#22c55e",
      height: 80
    })

    waveSurferRef.current.load(audioUrl)

    waveSurferRef.current.on("ready", () => {
      console.log("Waveform ready")
    })

    return () => {
      waveSurferRef.current.destroy()
    }

  }, [audioUrl])

  return (
    <div
      ref={waveformRef}
      className="w-full h-[80px] bg-gray-800 rounded"
    />
  )
}