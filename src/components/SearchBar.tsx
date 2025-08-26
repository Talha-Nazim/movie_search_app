"use client";
import { useState } from "react";

const SearchBar = ({ onSearch }: any) => {
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      onSearch(search);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center gap-2 mt-6">
      <input
        type="text"
        placeholder="Search for a movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
