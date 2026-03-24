import { useRef, useState } from "react"

export default function VolumeFader({ audioRef }) {

    const trackRef = useRef(null)

    const [value, setValue] = useState(0.8)

    const startDrag = (e) => {

        const move = (event) => {

            const rect = trackRef.current.getBoundingClientRect()

            let y = rect.bottom - event.clientY
            let percent = y / rect.height

            if (percent > 1) percent = 1
            if (percent < 0) percent = 0

            setValue(percent)

            if (audioRef.current) {
                audioRef.current.volume = percent
            }

        }

        const stop = () => {
            window.removeEventListener("mousemove", move)
            window.removeEventListener("mouseup", stop)
        }

        window.addEventListener("mousemove", move)
        window.addEventListener("mouseup", stop)

    }

    return (

        <div className="flex flex-col items-center gap-2">

            <div
                ref={trackRef}
                className="
        relative
        h-40
        w-4
        bg-gray-800
        rounded
        cursor-pointer
        "
                onMouseDown={startDrag}
            >

                <div
                    className="
          absolute
          -left-2
          translate-x-1/2
          w-8
          h-4
          bg-gray-600
          rounded
          shadow
          "
                    style={{
                        bottom: `${value * 100}%`,
                        transform: "translate(-50%, 50%)"
                    }}

                />

            </div>

            <span className="text-xs text-gray-400">
                VOL
            </span>

        </div>

    )

}