import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    if (e.key === "Enter") {
      const value = search.trim();

      if (!value) return;

      navigate(`/search/${value}`);
      setSearch("");
    }
  }

  return (
    <div className="w-full max-w-xl">
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
        className="w-full px-6 py-3 rounded-full bg-white text-gray-800 placeholder-gray-500 border border-gray-300 outline-none shadow-md focus:ring-2 focus:ring-cyan-500 transition"
      />
    </div>
  );
}

export default SearchBar;