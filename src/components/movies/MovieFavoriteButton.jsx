import { useMovieContext } from "../../contexts/useMovieContext";

export default function MovieFavoriteButton({ movie, className = "favorite-btn", children = "❤" }) {
    const { addFavorite, removeFavorite, isFavorite } = useMovieContext();
    const favorite = isFavorite(movie.id);

    function toggleFavorite() {
        if (favorite) {
            removeFavorite(movie.id);
        } else {
            addFavorite(movie);
        }
    }

    return (
        <button
            type="button"
            className={`${className}${favorite ? " favorited" : ""}`}
            aria-label={`Favorite ${movie.title}`}
            aria-pressed={favorite}
            onClick={toggleFavorite}
        >
            {children}
        </button>
    );
}
