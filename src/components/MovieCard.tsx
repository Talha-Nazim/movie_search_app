"use client";

import Link from "next/link";

const MovieCard = ({ movie }: any) => {
  return (
    <Link
      href={`/movie/${movie.imdbID}`}
      className="block rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="font-bold text-lg">{movie.Title}</h2>
        <p className="text-gray-600">{movie.Year}</p>
      </div>
    </Link>
  );
};

export default MovieCard;

