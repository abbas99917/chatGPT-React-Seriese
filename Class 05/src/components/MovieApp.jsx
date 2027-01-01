

import { useState } from 'react';
import Header from './Header'


import MovieList from './MovieList'
import SearchBar from './SearchBar'
import MovieDetails from './MovieDetails'

const MovieApp = () => {

    const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const [movies,setMovies] = useState([])
const [search,setSearch] = useState("")

const [selectedMovie, setSelectedMovie] = useState(null);

// loading
const [loading, setLoading] = useState(false);
// error state
const [error, setError] = useState("");

//
const [hasSearched, setHasSearched] = useState(false);

const handleViewDetails = async (id) => {

const URL = `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`;
    setLoading(true)

        const response = await fetch(URL)
        const data = await response.json()
        setSelectedMovie(data)
        setLoading(false)
}

console.log(Boolean(API_KEY));


const handleSearch = async () => {
  if (search.trim() === "") return;

  setError("");
  setLoading(true);
  setHasSearched(true);

  try {
    const URL = `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`;

    const response = await fetch(URL);
    const data = await response.json();
    if(data.Response === "False"){
      setError([data.Error])
      setSearch("")
      setMovies([])
      return
    }

    setMovies(data.Search || []);
    setSearch("")

  }catch{
      setError("Something went wrong. Please try again.");
      setMovies([]);

  } finally {
    setLoading(false);
  }
};



  return (
    <div className='min-h-screen flex  flex-col bg-gray-950 text-white'>

<Header />
<SearchBar search={search} setSearch={setSearch}  handleSearch={handleSearch} />

{loading ? (

  // LOADING
  <div className="flex justify-center items-center py-16">
    <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    <p className="text-blue-400 ml-3">Loading movies...</p>
  </div>

) : error ? (

  // ERROR
  <div className="flex justify-center items-center py-12">
    <p className="text-red-400 bg-red-500/10 border border-red-500/30 px-5 py-3 rounded-lg">
      {error}
    </p>
  </div>

) : !hasSearched ? (

  // INITIAL MESSAGE
  <p className="text-gray-400 text-center py-16">
    Search a movie to get started!
  </p>

) : movies.length === 0 ? (

  // NO MOVIES FOUND
  <div className="flex flex-col justify-center items-center py-16 text-center">
    <h2 className="text-2xl font-bold text-gray-300">
      No Movies Found
    </h2>
    <p className="text-gray-500 mt-2">
      Try searching with a different movie name.
    </p>
  </div>

) : (

  // MOVIE LIST
  <MovieList
    movies={movies}
    handleViewDetails={handleViewDetails}
  />

)}


{/* conditional rendering */}
{selectedMovie && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">

    <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-gray-900 p-5 shadow-2xl">

      <MovieDetails
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />

    </div>

  </div>
)}

      
    </div>
  )
}

export default MovieApp
