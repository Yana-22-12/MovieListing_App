import Image from "next/image";
import { getMovie } from "@/lib/tmdb";
import Link from "next/link";

interface MoviePageProps {
  params: { id: string };
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;

  const movie = await getMovie(id);

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Left: Movie Poster */}
      <div className="flex justify-center">
        <Image
          src={movie.poster}
          alt={movie.title}
          width={400}
          height={600}
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* Right: Movie Info */}
      <div className="md:col-span-2 flex flex-col justify-center">
        <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>

        <p className="text-gray-500 mb-2">
          Release Date: {movie.releaseDate} • Runtime: {movie.runtime} mins
        </p>

        <p className="text-yellow-400 mb-4">
          ⭐ {movie.rating} ({movie.votes} votes)
        </p>

        <p className="mb-6">{movie.overview}</p>

        <p className="text-gray-300">
          Genres: {movie.genres.length > 0 ? movie.genres.join(", ") : "N/A"}
        </p>
        <Link href={"/home"}>
          <button
            className="text-sm bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700
                transition mt-2"
          >
            Back to home
          </button>
        </Link>
      </div>
    </div>
  );
}
