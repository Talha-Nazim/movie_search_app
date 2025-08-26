import MovieDetails from "@/components/MovieDetails";

const getMovie = async (id: string) => {
  const res = await fetch(
    `http://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&i=${id}`
  );

  const data = await res.json();
  return data;
};
const MoviePage = async ({ params }: { params: { id: string } }) => {
  // const movie = await getMovie(params.id);
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie || movie.Response === "False") {
    return <p>Movie not found</p>;
  }
  return (
    <div>
      <MovieDetails movie={movie} />
    </div>
  );
};

export default MoviePage;
