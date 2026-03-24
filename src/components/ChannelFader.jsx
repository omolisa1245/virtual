import { useState } from "react"

export default function ChannelFader({ label }) {

  const [value,setValue] = useState(80)

  return(

    <div className="flex flex-col items-center">

      <div className="h-40 w-4 bg-gray-800 rounded relative">

        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e)=>setValue(e.target.value)}
          className="
          absolute
          w-40
          rotate-[-90deg]
          top-20
          left-[-68px]
          "
        />

      </div>

      <span className="text-xs mt-2 text-gray-400">
        {label}
      </span>

    </div>

  )

}