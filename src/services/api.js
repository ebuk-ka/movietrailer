const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3"; 
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export const getPopularMovies = async () => {
  try {
    const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
    console.log("Fetching URL:", url);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch from TMDB");
    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};


export const searchMovies = async (query) => {
  try {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    console.log("Searching URL:", url);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to search movies");
    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};


export const getMovieTrailer = async (movieId) => {
  try {
    const url = `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`;
    console.log("Fetching Trailer URL:", url);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch trailer");
    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};

export { BASE_URL, IMAGE_BASE_URL };
