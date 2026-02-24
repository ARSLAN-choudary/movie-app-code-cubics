import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const Favorites = () => {
  const { favorites, removeFromFavorites } = useContext(FavoritesContext);

  return (
    <div className="p-6 grid md:grid-cols-4 gap-4">
      {favorites.map((movie) => (
        <div key={movie.imdbID} className="bg-white p-4 shadow rounded">
          <img src={movie.Poster} className="h-64 w-full object-cover" />
          <h2 className="font-bold mt-2">{movie.Title}</h2>
          <button
            onClick={() => removeFromFavorites(movie.imdbID)}
            className="text-red-500 mt-2"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Favorites;