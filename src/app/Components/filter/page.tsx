"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Movie {
  id: number;
  title: string;
  release_date: string;
  poster_path?: string;
  vote_average: number;
}

interface Genre {
  id: number;
  name: string;
}

// Helper for pagination with ellipsis
function getPagination(page: number, totalPages: number, maxVisible = 5) {
  const pages: (number | string)[] = [];

  if (totalPages <= maxVisible + 4) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    const left = Math.max(1, page - Math.floor(maxVisible / 2));
    const right = Math.min(totalPages, page + Math.floor(maxVisible / 2));

    if (left > 1) {
      pages.push(1);
      if (left > 2) pages.push("...");
    }

    for (let i = left; i <= right; i++) pages.push(i);

    if (right < totalPages) {
      if (right < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }
  }

  return pages;
}

export default function FilterPage() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | undefined>();
  const [selectedYear, setSelectedYear] = useState<number | undefined>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch genres
  useEffect(() => {
    async function fetchGenres() {
      try {
        const res = await fetch("/api/genres"); // your existing genres endpoint
        const data = await res.json();
        setGenres(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchGenres();
  }, []);

  // Fetch movies whenever filters or page changes
  useEffect(() => {
    async function fetchMovies() {
      try {
        let url = `/api/discover?page=${page}&`;
        if (selectedGenre) url += `genreId=${selectedGenre}&`;
        if (selectedYear) url += `year=${selectedYear}&`;

        const res = await fetch(url);
        const data = await res.json();

        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (err) {
        console.error(err);
        setMovies([]);
        setTotalPages(1);
      }
    }

    fetchMovies();
  }, [selectedGenre, selectedYear, page]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Filter Movies</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          className="bg-gray-800 text-white px-3 py-2 rounded-md"
          onChange={(e) => {
            setSelectedGenre(Number(e.target.value) || undefined);
            setPage(1);
          }}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          className="bg-gray-800 text-white px-3 py-2 rounded-md"
          onChange={(e) => {
            setSelectedYear(Number(e.target.value) || undefined);
            setPage(1);
          }}
        >
          <option value="">All Years</option>
          {Array.from({ length: 30 }, (_, i) => 2025 - i).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

{/* Movies Grid */}
{movies.length === 0 ? (
  <p>No results found</p>
) : (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
    {movies.map((movie) => (
      <Link href={`/movies/${movie.id}`} key={movie.id}>
        <div className="bg-gray-900 p-3 rounded-md cursor-pointer hover:scale-105 transition-transform">
          <Image
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "/no-image.jpg"
            }
            alt={movie.title}
            width={300}
            height={450}
            className="rounded-md mb-2"
          />
          <h2 className="text-sm font-semibold">{movie.title}</h2>
          <p className="text-xs text-gray-400">{movie.release_date}</p>
          <p className="text-xs text-gray-400">
            ⭐ {movie.vote_average.toFixed(1)}/10
          </p>
        </div>
      </Link>
    ))}
  </div>
)}
      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-6 flex-wrap">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {getPagination(page, totalPages).map((p, idx) =>
          typeof p === "number" ? (
            <button
              key={idx}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded ${
                p === page ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
              }`}
            >
              {p}
            </button>
          ) : (
            <span key={idx} className="px-3 py-1">
              {p}
            </span>
          )
        )}

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
        <Link href={"/movies"}>
          <button
            className="text-sm bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700
                transition mt-2"
          >
            Back to movies
          </button>
        </Link>
      </div>
    </div>
  );
}
