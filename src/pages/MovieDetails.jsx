import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";

const API_KEY = "196db38f";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchMovie();
  }, [id]);

  if (loading) return <Loader />;

  if (!movie) return <p className="text-center mt-10 text-red-500">Movie not found</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <div className="flex-shrink-0 relative group">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
            alt={movie.Title}
            className="w-full md:w-80 rounded-xl shadow-xl transform transition duration-500 group-hover:scale-105"
          />
          {/* IMDb Rating Badge */}
          <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-1 rounded font-bold text-sm">
            ⭐ {movie.imdbRating || "N/A"}
          </div>
        </div>

        {/* Movie Info */}
        <div className="flex-1 flex flex-col justify-start">
          <h1 className="text-4xl font-bold mb-3">{movie.Title}</h1>
          <p className="text-gray-400 mb-2">Year: {movie.Year}</p>
          <p className="text-gray-400 mb-2">Genre: {movie.Genre}</p>
          <p className="text-gray-400 mb-2">Director: {movie.Director}</p>
          <p className="text-gray-400 mb-2">Actors: {movie.Actors}</p>
          <p className="text-gray-400 mb-4">Language: {movie.Language}</p>
          
          <h2 className="text-2xl font-semibold mb-2">Plot</h2>
          <p className="text-gray-200">{movie.Plot}</p>

          <div className="mt-6 flex flex-wrap gap-4">
            <p className="bg-gray-700 px-3 py-1 rounded">Runtime: {movie.Runtime}</p>
            <p className="bg-gray-700 px-3 py-1 rounded">Awards: {movie.Awards}</p>
            <p className="bg-gray-700 px-3 py-1 rounded">BoxOffice: {movie.BoxOffice}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;