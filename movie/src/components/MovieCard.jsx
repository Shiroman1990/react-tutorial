import "./MovieCard.css";

function MovieCard({ movie }) {
  function onFavoriteClick() {
    console.log(`Favorite clicked for movie: ${movie.title}`);
  }
  return (
    <div className="movie-card">
      <div className="movie-card-content"  >
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={`${movie.title} poster`}
        />
        <div className="movie-overlay">
          <button className="favorite-button" onClick={onFavoriteClick}>
            ❤
          </button>
        </div>
        <h3>{movie.title}</h3>
        <h2>{movie.release_date}</h2>
        <p>{movie.overview}</p>
      </div>
    </div>
  );
}

export default MovieCard;
