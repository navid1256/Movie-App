import "../assets/css/Favorites.css";
import { useMovieContext } from "../contexts/useMovieContext";
import MovieCard from "../components/movies/MovieCard";

function Favorites() {
    const { favorites } = useMovieContext();

    if (favorites.length === 0) {
        return (
            <div className="favorites-empty">
                <h2>No favorite movie Yet</h2>
                <p>Start adding movies to your favorites and they will appear here</p>
            </div>
        );
    }

    return (
        <div className="favorites">
            <h2>My Favorite Movies</h2>
            <div className="movie-grid">
                {favorites.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default Favorites;


