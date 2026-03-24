export default function EQ({ bass, mid, treble }) {

    return (

        <div className="flex flex-col gap-3">

            <label className="text-xs text-white">Bass</label>
            <input
                type="range"
                min="-30"
                max="30"
                onChange={(e) => bass.gain.value = e.target.value}
            />

            <label className="text-xs text-white">Mid</label>
            <input
                type="range"
                min="-30"
                max="30"
                onChange={(e) => mid.gain.value = e.target.value}
            />

            <label className="text-xs text-white">Treble</label>
            <input
                type="range"
                min="-30"
                max="30"
                onChange={(e) => treble.gain.value = e.target.value}
            />

        </div>

    )

}