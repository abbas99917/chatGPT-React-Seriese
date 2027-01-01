import React from 'react'
import { IoIosCloseCircle } from "react-icons/io";
const MovieDetails = ({ movie, onClose}) => {
return (
  <div className="relative w-full">

    {/* Close Button */}
    <button
      onClick={onClose}
      className="absolute top-2 right-2 z-10 cursor-pointer text-gray-400 hover:text-red-500 transition"
    >
      <IoIosCloseCircle size={40} />
    </button>

    <div className="flex flex-col sm:flex-row gap-5 items-start">

      {/* Movie Poster */}
      <img
        className="w-full sm:w-40 h-56 object-cover rounded-xl shadow-lg"
        src={movie.Poster}
        alt={movie.Title}
      />

      {/* Movie Information */}
      <div className="flex flex-col gap-2 flex-1">

        <h1 className="text-xl font-bold text-white pr-7">
          {movie.Title}
        </h1>

        <p className="text-gray-400 text-sm">
          {movie.Year} • {movie.Runtime}
        </p>

        <p className="text-blue-400 text-sm">
          {movie.Genre}
        </p>

        <p className="text-gray-300 text-sm">
          <span className="font-semibold text-white">Director:</span> {movie.Director}
        </p>

        <p className="text-gray-300 text-sm">
          <span className="font-semibold text-white">Actors:</span> {movie.Actors}
        </p>

        <p className="text-gray-400 text-sm leading-relaxed">
          {movie.Plot}
        </p>

        <p className="text-yellow-400 font-bold">
          ⭐ IMDb: {movie.imdbRating}
        </p>

      </div>
    </div>
  </div>
)
}

export default MovieDetails
