import "../../assets/css/MovieTrailer.css";

export default function WatchTrailerButton({ onClick, loading = false }) {
    return (
        <button
            type="button"
            className="watch-trailer-button"
            onClick={onClick}
            disabled={loading}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4.8v14.4L19 12 7 4.8Z" />
            </svg>
            {loading ? "Finding Trailer..." : "Watch Trailer"}
        </button>
    );
}
