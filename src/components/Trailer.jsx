function Trailer({ videoKey }) {
  return (
    <iframe
      className="w-full h-64"
      src={`https://www.youtube.com/embed/${videoKey}`}
      title="Movie Trailer"
      allowFullScreen
    ></iframe>
  );
}

export default Trailer;
