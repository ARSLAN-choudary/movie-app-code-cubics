import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center mt-6"
    >
      <input
        type="text"
        placeholder="Search movies..."
        className="w-full max-w-xl px-4 py-3 rounded-l-lg bg-gray-800 text-white border border-gray-700 focus:outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="bg-blue-600 px-6 py-3 rounded-r-lg hover:bg-blue-700">
        Search
      </button>
    </form>
  );
};

export default SearchBar;