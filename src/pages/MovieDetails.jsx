import { useEffect, useState } from "react";
import { getMovieTrailer } from "../services/api";
import Trailer from "../components/Trailer";

function MovieDetails({ movieId }) {
  const [trailerKey, setTrailerKey] = useState("");

  useEffect(() => {
    const fetchTrailer = async () => {
      const data = await getMovieTrailer(movieId);
      console.log("Trailer data:", data); // check in console
      if (data && data.results.length > 0) {
        const ytTrailer = data.results.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        );
        if (ytTrailer) setTrailerKey(ytTrailer.key);
      }
    };
    fetchTrailer();
  }, [movieId]);

  return (
    <div className="px-6 py-4">
      <h2 className="text-white text-xl mb-2">Trailer</h2>
      {trailerKey ? (
        <Trailer videoKey={trailerKey} />
      ) : (
        <p className="text-gray-400">No trailer available for this movie.</p>
      )}
    </div>
  );
}

export default MovieDetails;
