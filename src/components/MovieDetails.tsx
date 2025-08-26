"use client";

interface MovieDetailsProps {
  movie: {
    Poster: string;
    Title: string;
    Year: string;
    Genre: string;
    Plot: string;
    Ratings: { Source: string; Value: string }[];
  };
}

const MovieDetails = ({ movie }: MovieDetailsProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-8 mt-10">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-full md:w-1/3 rounded-lg shadow-lg"
      />
      <div className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold">{movie.Title}</h1>
        <p>
          <strong>Year: </strong>
          {movie.Year}
        </p>
        <p>
          <strong>Genre: </strong>
          {movie.Genre}
        </p>
        <p className="text-gray-700">{movie.Plot}</p>
        <h2 className="text-xl font-semibold mt-4">Ratings</h2>
        <ul className="list-disc pl-5">
          {movie.Ratings?.map((rating, index) => (
            <li key={index}>
              {rating.Source}: {rating.Value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MovieDetails;
