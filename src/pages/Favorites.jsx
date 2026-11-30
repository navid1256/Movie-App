import { Link } from "react-router-dom";
import "../assets/css/Favorites.css";
import "../assets/css/MovieCatalog.css";
import { useMovieContext } from "../contexts/useMovieContext";
import MovieCard from "../components/movies/MovieCard";

function Favorites() {
    const { favorites } = useMovieContext();

    return (
        <section className="catalog-page" aria-labelledby="favorites-heading">
            <header className="catalog-page-header">
                <h1 id="favorites-heading">Favorites</h1>
            </header>
            {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} titleTag="h2" />
            ))}
            {favorites.length === 0 && (
                <div className="catalog-status favorites-empty">
                    <h2>No favorites yet</h2>
                    <p>Tap the heart on any movie to save it here.</p>
                    <Link to="/" className="catalog-action">Browse movies</Link>
                </div>
            )}
        </section>
    );
}

export default Favorites;


