import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favourites, setFavourites] = useState([]);

  // Load favourites from localStorage
  useEffect(() => {
    const storedFavourites = localStorage.getItem("favourites");
    if (storedFavourites) setFavourites(JSON.parse(storedFavourites));
  }, []);

  // Fetch popular movies initially
  useEffect(() => {
    const fetchMovies = async () => {
      const data = await getPopularMovies();
      if (data) setMovies(data.results);
    };
    fetchMovies();
  }, []);

  // Search as user types
  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!searchQuery.trim()) {
        const data = await getPopularMovies();
        if (data) setMovies(data.results);
        return;
      }
      const data = await searchMovies(searchQuery);
      if (data) setMovies(data.results);
    };
    fetchSearchResults();
  }, [searchQuery]);

  return (
    <div className="px-6 py-4">
      <input
        type="text"
        placeholder="Search movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full md:w-1/2 px-3 py-2 rounded-md outline-none mb-4 text-white bg-zinc-800 placeholder-gray-400"
      />

      {movies.length === 0 && (
        <p className="text-white">No movies found for "{searchQuery}"</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            favourites={favourites}
            setFavourites={setFavourites}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
