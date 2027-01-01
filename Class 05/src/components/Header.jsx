import React from 'react'
import { FaFilm } from "react-icons/fa";

const Header = () => {
return (
  <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-gray-950 via-blue-950 to-gray-950 border-b border-blue-900/50 shadow-lg">

    <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-2 px-4 py-5">

      {/* Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="bg-blue-600/20 p-2 rounded-xl border border-blue-500/30">
          <FaFilm className="text-blue-400 text-2xl" />
        </div>

        <h1 className="text-white text-2xl sm:text-3xl font-extrabold tracking-wide">
          React <span className="text-blue-400">Movie Search</span>
        </h1>
      </div>

      {/* Subtitle */}
      <p className="text-gray-400 text-sm sm:text-base">
        Discover your next favorite movie
      </p>

      {/* Decorative Line */}
      <div className="w-16 h-1 bg-blue-500 rounded-full mt-1"></div>

    </div>
  </header>
)
}

export default Header;
