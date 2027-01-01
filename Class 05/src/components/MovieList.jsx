import React from 'react'
import MovieCard from './MovieCard'
const MovieList = ({movies , handleViewDetails}) => {
  return (
<div className='grid grid-cols-1 p-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'>
   
   {movies.map((mov)=>{
    return(
        <div key={mov.imdbID}>
            <MovieCard movie={mov} handleViewDetails={handleViewDetails} />
        </div>
    )
   })}

</div>
  )
}

export default MovieList
