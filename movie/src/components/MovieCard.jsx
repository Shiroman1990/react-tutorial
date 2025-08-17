
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { addFavorite, favorites } = useFavorites();
  const isFavorite = favorites.some((m) => m.id === movie.id);

  function onFavoriteClick() {
    if (!isFavorite) {
      addFavorite(movie);
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-card-content">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={`${movie.title} poster`}
        />
        <div className="movie-overlay">
          <button
            className="favorite-button"
            onClick={onFavoriteClick}
            disabled={isFavorite}
            title={isFavorite ? "Already in favorites" : "Add to favorites"}
          >
            {isFavorite ? "★" : "❤"}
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
