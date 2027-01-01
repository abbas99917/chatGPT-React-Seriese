import React from 'react'
import { CiSearch } from "react-icons/ci";
const SearchBar = ({search, setSearch, handleSearch }) => {
  return (
<div className="flex justify-center mt-5 w-full gap-3 bg-gray-900 p-2 rounded-xl">
  <div className="w-full flex items-center gap-3">

    <input
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
   onKeyDown={(e) => {
  if (e.key === "Enter") {
    handleSearch()
  }
}}
      type="text"
      className="border border-gray-700 bg-gray-800 text-white rounded-md py-3 px-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Search your favorite movie..."
    />

    <button
    onClick={handleSearch}
     className="bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2 py-3 transition duration-300 cursor-pointer px-4">
      <CiSearch size={22} />
      Search
    </button>

  </div>
</div>
  )
}

export default SearchBar
