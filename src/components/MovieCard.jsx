import { IMAGE_BASE_URL } from "../services/api";
import { Link } from "react-router-dom";

function MovieCard({ movie, favourites = [], setFavourites }) {
  // Add/remove favourite
  const onFavouriteClick = (e) => {
    e.preventDefault(); // prevent navigating when clicking heart
    if (!favourites.find((fav) => fav.id === movie.id)) {
      const newFavourites = [...favourites, movie];
      setFavourites?.(newFavourites);
      localStorage.setItem("favourites", JSON.stringify(newFavourites));
      alert(`Added ${movie.title} to favourites`);
    } else {
      // Optional: remove if already in favourites
      const newFavourites = favourites.filter((fav) => fav.id !== movie.id);
      setFavourites?.(newFavourites);
      localStorage.setItem("favourites", JSON.stringify(newFavourites));
      alert(`Removed ${movie.title} from favourites`);
    }
  };

  const isFavourite = favourites.find((fav) => fav.id === movie.id);

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-zinc-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform relative">
        <img
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-64 object-cover"
        />
        <button
          onClick={onFavouriteClick}
          className={`absolute top-2 right-2 rounded-full p-2 ${
            isFavourite ? "bg-red-600 text-white" : "bg-black/60 text-white hover:bg-red-600"
          }`}
        >
          ❤️
        </button>
        <div className="p-3">
          <h3 className="text-white font-semibold">{movie.title}</h3>
          <p className="text-gray-400 text-sm">{movie.release_date}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard; // ✅ Make sure this is here!
