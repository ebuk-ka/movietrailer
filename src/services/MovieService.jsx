import { fetchFromTMDB} from './API';

export const getPopularMovies = async () => {
    return await fetchFromTMDB("/movie/${id}")
}
export const getMovieTrailer = async (movieId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
    );
    if (!response.ok) throw new Error("Failed to fetch trailer");
    return await response.json();
  } catch (error) {
    console.log(error);
    return null;
  }
};
