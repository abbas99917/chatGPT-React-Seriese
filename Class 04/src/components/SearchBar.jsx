
import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ city, setCity, handleSearch }) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
        placeholder="Enter city name..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-xl transition"
      >
        <FaSearch />
      </button>
    </div>
  );
};

export default SearchBar;
