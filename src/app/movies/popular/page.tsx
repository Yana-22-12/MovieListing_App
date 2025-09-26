// app/now-playing/page.tsx
import Image from "next/image";
import Link from "next/link";
import { getNowPlayingMovies } from "@/lib/tmdb";

export default async function NowPlayingPage() {
  const movies = await getNowPlayingMovies();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Now Playing</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <div className="cursor-pointer group">
              <Image
                src={movie.poster}
                alt={movie.title}
                width={300}
                height={450}
                className="rounded-lg shadow-md group-hover:opacity-80 transition"
              />
              <h2 className="mt-2 text-center text-sm font-medium">
                {movie.title}
              </h2>
              <p className="text-sm text-gray-400 text-center">
                ⭐ {movie.rating} | {movie.releaseDate}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
