

export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  rating: number;
  vote_average: number;
  vote_count: number;
  genre: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

async function fetchFromTMDB(endpoint: string) {
  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`;

  console.log("Fetching TMDB URL:", url); // 👈 log the actual URL

  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const text = await res.text(); // read raw response
    throw new Error(`TMDb API error: ${res.status} - ${text}`);
  }

  try {
    return await res.json();
  } catch (err) {
    throw new Error(`Failed to parse JSON: ${err}`);
  }
}




// Popular Movies
export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB("/movie/popular");
  return data.results as Movie[];
}

// Movie Details
export async function getMovieDetails(id: number): Promise<Movie> {
  return await fetchFromTMDB(`/movie/${id}`);
}

// Helper for Images
export function getMovieImage(
  path: string | null,
  size: "w200" | "w500" | "original" = "w500"
) {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : "/no-image.jpg";
}

export async function getMovies() {
  if (
    !process.env.NEXT_PUBLIC_BASE_URL ||
    !process.env.NEXT_PUBLIC_TMDB_API_KEY
  ) {
    throw new Error(
      "Missing environment variables. Check BASE_URL and TMDB_API_KEY."
    );
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }
  const data = await res.json();
  return (data.results as Movie[]).map((m: Movie) => ({
    id: m.id, // ✅ unique ID
    title: m.title,
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "/no-image.jpg",
    overview: m.overview,
    rating: m.vote_average,
    votes: m.vote_count,
    releaseDate: m.release_date,
  }));
}


export async function getMovie(id: string) {
  if (!BASE_URL || !API_KEY) {
    throw new Error(
      "Missing environment variables. Check BASE_URL and TMDB_API_KEY."
    );
  }

  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
    { next: { revalidate: 60 } } // ISR caching (refresh every 60s)
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch movie with id ${id}`);
  }

  const m = await res.json();

  return {
    id: m.id,
    title: m.title,
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "/no-image.jpg",
    backdrop: m.backdrop_path
      ? `https://image.tmdb.org/t/p/original${m.backdrop_path}`
      : null,
    overview: m.overview,
    rating: m.vote_average,
    votes: m.vote_count,
    releaseDate: m.release_date,
    runtime: m.runtime,
    genres: m.genres ? m.genres.map((g: { id: number; name: string }) => g.name) : [],
   
  };
}


export async function getNowPlayingMovies() {
  if (!BASE_URL || !API_KEY) {
    throw new Error("Missing environment variables. Check BASE_URL and TMDB_API_KEY.");
  }

  const res = await fetch(
    `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`,
    { next: { revalidate: 60 } } // cache for 60s
  );

  if (!res.ok) {
    throw new Error("Failed to fetch now playing movies");
  }

  const data = await res.json();

  return (data.results as Movie[]).map((m) => ({
    id: m.id,
    title: m.title,
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "/no-image.jpg",
    overview: m.overview,
    rating: m.vote_average,
    votes: m.vote_count,
    releaseDate: m.release_date,
  }));
}



export async function searchMovies(query: string) {
  if (!process.env.NEXT_PUBLIC_BASE_URL || !process.env.NEXT_PUBLIC_TMDB_API_KEY) {
    throw new Error("Missing environment variables. Check BASE_URL and TMDB_API_KEY.");
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/search/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(
      query
    )}&page=1&include_adult=false`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to search movies");
  }

  const data = await res.json();

  return (data.results as Movie[]).map((m: Movie) => ({
    id: m.id,
    title: m.title,
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "/no-image.jpg",
    overview: m.overview,
    rating: m.vote_average,
    votes: m.vote_count,
    releaseDate: m.release_date,
  }));
}




// Discover Movies (with filters)
export async function discoverMovies(params: {
  genre?: string;
  year?: number;
  page?: number;
}) {
  if (!BASE_URL || !API_KEY) {
    throw new Error("Missing environment variables.");
  }

  const { genre, year, page = 1 } = params;
  let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&page=${page}`;

  if (genre) url += `&with_genres=${genre}`;
  if (year) url += `&primary_release_year=${year}`;

  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch discover movies");

  return res.json();
}

// Get Genres
export async function getGenres() {
  if (!BASE_URL || !API_KEY) {
    throw new Error("Missing environment variables.");
  }

  const res = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
  );
  if (!res.ok) throw new Error("Failed to fetch genres");

  const data = await res.json();
  return data.genres; // [{id: 28, name: "Action"}, ...]
}

