import "../../assets/css/MovieCard.css"
import { Link } from "react-router-dom"
import { getTmdbImage } from "../../services/api"
import MovieFavoriteButton from "./MovieFavoriteButton"

function MovieCard({ movie, titleTag: Title = "h3" }) {
    const poster = getTmdbImage(movie.poster_path, "w500");
    const rating = Number.isFinite(movie.vote_average)
        ? movie.vote_average.toFixed(1)
        : null;

    return (
        <div className="movie-card">
            <Link className="movie-card-link" to={`/movies/${movie.id}`} aria-label={movie.title}>
                <div className="movie-poster">
                    {poster ? (
                        <img src={poster} alt="" loading="lazy" />
                    ) : (
                        <div className="movie-poster-placeholder">Poster unavailable</div>
                    )}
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
            </Link>
            <MovieFavoriteButton movie={movie} />
        </div>

    );
}

export default MovieCard;
