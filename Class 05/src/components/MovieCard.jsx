import React from 'react'

const MovieCard = ({movie, handleViewDetails}) => {
  return (
     <div className="flex flex-col mt-5">

      <div className="w-full p-3 flex flex-col gap-2 bg-gray-900 shadow-xl rounded-xl">

        <img
          className="w-full h-80 object-cover rounded-lg"
          src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x400?text=No+Poster"}
          alt="Movie Poster"
        />

        <p className="text-white font-bold text-lg">
         {movie.Title}
        </p>

        <p className="text-gray-400 text-sm">
          {movie.Year}
        </p>

        <button
        onClick={()=> handleViewDetails(movie.imdbID)}
         className="bg-blue-700 cursor-pointer hover:bg-blue-600 transition p-2 rounded-lg text-white">
          View Details
        </button>

      </div>
    </div>
  )
}

export default MovieCard
