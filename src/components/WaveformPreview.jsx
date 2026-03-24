import { useEffect, useRef } from "react"
import WaveSurfer from "wavesurfer.js"

export default function WaveformPreview({ url }) {

    const containerRef = useRef(null)

    useEffect(() => {

        if (!url) return

        const wave = WaveSurfer.create({

            container: containerRef.current,
            waveColor: "#555",
            progressColor: "#00f0ff",
            height: 60,
            barWidth: 2,
            responsive: true

        })

        wave.load(url)

        return () => wave.destroy()

    }, [url])

    return (
        <div ref={containerRef} className="w-full" />
    )

}