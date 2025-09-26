export const metadata = {
  title: "Home-Mlink",
  description: "Movie Link Application",
};
import React from "react";  
import Image from "next/image";
import { getMovieImage } from "@/lib/tmdb";
import { getPopularMovies } from "@/lib/tmdb";
import Link from "next/link";


export default async function Movies() {
  const movies = await getPopularMovies();
  console.log(movies);

  return (
    <div className="container grid  mx-auto px-4">
      <section>
        <div className=" py-6">
          <h1 className="text-2xl font-bold mb-4">Popular Movies</h1>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <li
                key={movie.id}
                className="bg-gray-800 text-white p-3 rounded-lg"
              >
                <Link href={`/movies/${movie.id}`}>
                  <Image
                    src={getMovieImage(movie.poster_path, "w500")}
                    alt={movie.title}
                    width={400}
                    height={200}
                    className="rounded-lg mb-2"
                  />
                </Link>
                <p className="font-semibold">{movie.title}</p>
                <p className="text-sm opacity-70">{movie.release_date}</p>
                {/* ⭐ Rating + Votes */}
                <p className="text-sm opacity-70">
                  ⭐ {movie.vote_average.toFixed(1)} / 10 ({movie.vote_count}{" "}
                  reviews)
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
