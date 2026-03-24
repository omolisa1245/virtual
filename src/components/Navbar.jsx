import { Settings } from "lucide-react";

export default function Navbar() {
  return (
    <div className="h-12 bg-gradient-to-b from-zinc-700 to-zinc-900 flex items-center justify-between px-4 text-white">

      {/* Left */}
      <div className="flex items-center gap-4">
        <h1 className="text-red-500 font-bold">LISA VIRTUAL</h1>

        <span className="text-xs hidden lg:block bg-zinc-800 px-2 py-1 rounded">
          NOT LOGGED IN
        </span>

        <select className="bg-zinc-800 hidden lg:block text-sm px-2 py-1 rounded">
          <option>STARTER</option>
          <option>PRO</option>
          <option>PERFORMANCE</option>
        </select>
      </div>

      {/* Center Deck Indicators */}
      <div className="lg:flex hidden  gap-1">
        {[1,2,3,4].map((i)=>(
          <div
            key={i}
            className="w-6 h-1 bg-zinc-500 rounded"
          />
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        <input
          type="range"
          className="w-28"
        />

        <button className="p-1 bg-zinc-800 rounded">
          <Settings size={16}/>
        </button>

      </div>

    </div>
  );
}