"use client";

import { useRouter } from "next/navigation";
import {  useState } from "react";


export default function SearchBar() {
const [query, setQuery] = useState("");
const router = useRouter();

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!query.trim()) return;
  router.push(`/search?query=${encodeURIComponent(query)}`);
  setQuery("");
};

return(

<form onSubmit={handleSubmit} className="flex items-center gap-2 ml-auto">
  <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search movies..."
    className="bg-gray-800 text-white text-sm px-3 py-2 rounded-md outline-none w-40 md:w-64 ml-auto "
  />

  
  <button
    type="submit"
    className="text-sm bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition"
  >
    Search
  </button>
</form>

);
}