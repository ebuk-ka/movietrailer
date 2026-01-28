import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Favourite() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavourites = localStorage.getItem("favourites");
    if (storedFavourites) setFavourites(JSON.parse(storedFavourites));
  }, []);

  return (
    <div className="px-6 py-4">
      <h1 className="text-white text-2xl mb-4">My Favourites</h1>

      {favourites.length === 0 ? (
        <p className="text-gray-400">You haven’t added any movies yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favourites.map((movie) => (
            <MovieCard
              movie={movie}
              key={movie.id}
              favourites={favourites}
              setFavourites={setFavourites}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourite;
