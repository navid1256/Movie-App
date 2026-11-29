import "../assets/css/MovieCard.css"
import { useMovieContext } from "../contexts/useMovieContext"

function MovieCard({ movie, titleTag: Title = "h3" }) {
    const { addFavorite, removeFavorite, isFavorite } = useMovieContext();
    const favorite = isFavorite(movie.id);
    const rating = Number.isFinite(movie.vote_average)
        ? movie.vote_average.toFixed(1)
        : null;

    function onFavoriteClick(e) {
        e.preventDefault();
        if (favorite) {
            removeFavorite(movie.id);
        } else {
            addFavorite(movie);
        }
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                {movie.poster_path ? (
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} loading="lazy" />
                ) : (
                    <div className="movie-poster-placeholder" role="img" aria-label={`Poster unavailable for ${movie.title}`}>
                        <span>Poster unavailable</span>
                    </div>
                )}
                <div>
                    <button
                        type="button"
                        className={`favorite-btn ${favorite ? 'favorited' : ''}`}
                        aria-label={`Favorite ${movie.title}`}
                        aria-pressed={favorite}
                        onClick={onFavoriteClick}
                    >
                        ❤
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <Title className="movie-title">{movie.title}</Title>
                <div className="movie-meta">
                    <p>{movie.release_date}</p>
                    {rating !== null && (
                        <p className="movie-rating" aria-label={`Rating ${rating} out of 10`}>
                            <span aria-hidden="true">★</span> {rating}
                        </p>
                    )}
                </div>
            </div>
        </div>

    );
}

export default MovieCard;
