import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const MovieCard = ({ movie }) => {
  const { addToFavorites } = useContext(FavoritesContext);

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold text-lg truncate">
          {movie.Title}
        </h2>
        <p className="text-gray-400 text-sm">{movie.Year}</p>

        <div className="flex justify-between items-center mt-3">
          <Link
            to={`/movie/${movie.imdbID}`}
            className="text-blue-400 hover:underline text-sm"
          >
            View Details
          </Link>

          <button
            onClick={() => addToFavorites(movie)}
            className="text-red-400 text-lg hover:scale-125 transition"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;