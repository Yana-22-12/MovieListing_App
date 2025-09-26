"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

type Movie = {
  id: number;
  title: string;
  poster: string;
  rating: number;
  releaseDate: string;
};

// Helper function for dynamic pagination
function getPagination(page: number, totalPages: number, maxVisible = 5) {
  const pages: (number | string)[] = [];

  if (totalPages <= maxVisible + 4) {
    // Show all pages if small number of pages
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

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!query) return;

    const fetchMovies = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${
            process.env.NEXT_PUBLIC_TMDB_API_KEY
          }&query=${encodeURIComponent(
            query
          )}&include_adult=false&language=en-US&page=${page}`
        );

        const data = await res.json();

        if (data.results && data.results.length > 0) {
          setMovies(
            data.results.map((m: any) => ({
              id: m.id,
              title: m.title,
              poster: m.poster_path
                ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
                : "/no-poster.png",
              rating: m.vote_average,
              releaseDate: m.release_date,
            }))
          );
          setTotalPages(data.total_pages);
        } else {
          setMovies([]);
          setTotalPages(1);
        }
      } catch (err) {
        console.error("Error fetching movies:", err);
        setMovies([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query, page]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Search Results for: {query}</h1>

      {loading && <p>Loading...</p>}

      {/* No Results Found */}
      {!loading && movies.length === 0 && (
        <div className="text-center mt-10">
          <p className="text-gray-400 text-lg mb-4">❌ No Results Found</p>
          <Link href={"/movies"}>
            <button
              onClick={() => setPage(1)}
              className="bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700 transition"
            >
              Back to Home
            </button>
          </Link>
        </div>
      )}

      {/* Movies Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <div className="cursor-pointer">
              <Image
                src={movie.poster}
                alt={movie.title}
                width={300}
                height={450}
                className="rounded-lg shadow-lg"
              />
              <h2 className="mt-2 text-lg font-semibold">{movie.title}</h2>
              <p className="text-sm text-gray-400">
                ⭐ {movie.rating} | {movie.releaseDate}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {movies.length > 0 && (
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
                  p === page
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-black"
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
              Back to Home
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
