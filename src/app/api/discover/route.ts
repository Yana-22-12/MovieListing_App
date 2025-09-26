import { NextResponse } from "next/server";
import { discoverMovies } from "@/lib/tmdb";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const genreId = searchParams.get("genreId");
  const year = searchParams.get("year");
  const page = searchParams.get("page");

  const movies = await discoverMovies({
    genre: genreId ? String(genreId) : undefined,
    year: year ? Number(year) : undefined,
    page: page ? Number(page) : 1, 
  });

  return NextResponse.json(movies);
}

