import { useEffect, useRef, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getMovieTrailer, getPopularMovies, searchMovies } from "../services/api";
import "../assets/css/Home.css";

const MOVIE_GENRES = {
    12: "Adventure",
    14: "Fantasy",
    16: "Animation",
    18: "Drama",
    27: "Horror",
    28: "Action",
    35: "Comedy",
    36: "History",
    37: "Western",
    53: "Thriller",
    80: "Crime",
    99: "Documentary",
    878: "Sci-Fi",
    9648: "Mystery",
    10402: "Music",
    10749: "Romance",
    10751: "Family",
    10752: "War",
    10770: "TV Movie",
};

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [popularMovies, setPopularMovies] = useState([]);
    const [heroMovies, setHeroMovies] = useState([]);
    const [heroIndex, setHeroIndex] = useState(0);
    const [movies, setMovies] = useState([]);
    const [activeSearch, setActiveSearch] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [trailer, setTrailer] = useState(null);
    const [trailerLoading, setTrailerLoading] = useState(false);
    const [trailerError, setTrailerError] = useState("");
    const trailerDialogRef = useRef(null);

    useEffect(() => {
        let isActive = true;

        const fetchMovies = async () => {
            try {
                const popular = await getPopularMovies();
                if (!isActive) return;

                const moviesWithArtwork = popular.filter(
                    (movie) => movie.backdrop_path || movie.poster_path
                );
                setPopularMovies(popular);
                setHeroMovies(moviesWithArtwork);
                setMovies(popular);
            } catch (error) {
                if (!isActive) return;
                console.error("Error fetching popular movies:", error);
                setError("Failed to fetch popular movies. Please try again later.");
            } finally {
                if (isActive) setLoading(false);
            }
        };

        fetchMovies();

        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        if (heroMovies.length < 2) return undefined;

        const intervalId = window.setInterval(() => {
            setHeroIndex((currentIndex) => (currentIndex + 1) % heroMovies.length);
        }, 7000);

        return () => window.clearInterval(intervalId);
    }, [heroMovies.length]);

    const featuredMovie = heroMovies[heroIndex];
    const genreNames = featuredMovie?.genre_ids
        ?.map((genreId) => MOVIE_GENRES[genreId])
        .filter(Boolean)
        .slice(0, 2)
        .join(", ");
    const rating = Number.isFinite(featuredMovie?.vote_average)
        ? featuredMovie.vote_average.toFixed(1)
        : null;
    const releaseYear = featuredMovie?.release_date?.slice(0, 4);
    const heroImagePath = featuredMovie?.backdrop_path || featuredMovie?.poster_path;
    const heroImageSize = featuredMovie?.backdrop_path ? "original" : "w700";

    useEffect(() => {
        const dialog = trailerDialogRef.current;
        if (trailer && dialog && !dialog.open) {
            dialog.showModal();
        }
    }, [trailer]);

    const handleSearch = async (event) => {
        event.preventDefault();
        if (loading) return;

        const query = searchQuery.trim();
        setLoading(true);
        setError(null);

        try {
            const results = query ? await searchMovies(query) : popularMovies;
            setMovies(results);
            setActiveSearch(query);
        } catch (error) {
            console.error("Error searching movies:", error);
            setError("Failed to search movies. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleWatchTrailer = async () => {
        if (!featuredMovie || trailerLoading) return;

        setTrailerLoading(true);
        setTrailerError("");

        try {
            const trailerKey = await getMovieTrailer(featuredMovie.id);
            if (trailerKey) {
                setTrailer({ key: trailerKey, title: featuredMovie.title });
            } else {
                setTrailerError("No trailer is available for this movie.");
            }
        } catch (error) {
            console.error("Error fetching movie trailer:", error);
            setTrailerError("Couldn't load the trailer. Please try again.");
        } finally {
            setTrailerLoading(false);
        }
    };

    const heroDescription = featuredMovie?.overview
        || "Explore popular movies and find your next favorite.";

    return (
        <div className="home">
            <section className="hero-section" aria-label="Featured popular movies">
                {heroImagePath && (
                    <div
                        key={`backdrop-${featuredMovie.id}`}
                        className="hero-backdrop"
                        style={{
                            backgroundImage: `url("https://image.tmdb.org/t/p/${heroImageSize}${heroImagePath}")`,
                        }}
                        aria-hidden="true"
                    />
                )}

                <div
                    key={`content-${featuredMovie?.id ?? "hero-placeholder"}`}
                    className="hero-content"
                >
                    <h1 className="hero-title">
                        {featuredMovie?.title ?? "Discover Your Next Favorite"}
                    </h1>

                    {featuredMovie && (
                        <div className="hero-meta">
                            {rating !== null && (
                                <span className="hero-rating">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
                                    </svg>
                                    <strong>{rating}</strong>
                                    {genreNames && <span>({genreNames})</span>}
                                </span>
                            )}
                            {releaseYear && <span className="hero-year">{releaseYear}</span>}
                        </div>
                    )}

                    <p className="hero-overview">{heroDescription}</p>

                    {featuredMovie && (
                        <button
                            type="button"
                            className="watch-trailer-button"
                            onClick={handleWatchTrailer}
                            disabled={trailerLoading}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M7 4.8v14.4L19 12 7 4.8Z" />
                            </svg>
                            {trailerLoading ? "Finding Trailer..." : "Watch Trailer"}
                        </button>
                    )}

                    {trailerError && (
                        <p className="trailer-message" role="status">
                            {trailerError}
                        </p>
                    )}
                </div>

                <div className="hero-search">
                    <form className="search-form" role="search" onSubmit={handleSearch}>
                        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="10.8" cy="10.8" r="6.8" />
                            <path d="m16 16 5 5" />
                        </svg>
                        <input
                            type="search"
                            aria-label="Search movies"
                            placeholder="Search for movies..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                        <button type="submit" className="search-button" disabled={loading}>
                            Search
                        </button>
                    </form>
                </div>
            </section>

            <section className="home-results" aria-labelledby="movie-results-heading">
                <div className="results-heading">
                    <h2 id="movie-results-heading">
                        {activeSearch ? "Search Results" : "Popular Movies"}
                    </h2>
                    {activeSearch && <p>Showing results for “{activeSearch}”</p>}
                </div>

                {loading && <p className="home-status" role="status">Loading movies...</p>}
                {error && <p className="home-error" role="alert">{error}</p>}
                {!loading && !error && movies.length === 0 && (
                    <p className="home-status" role="status">No movies found.</p>
                )}

                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </section>

            <dialog
                ref={trailerDialogRef}
                className="trailer-dialog"
                aria-labelledby="trailer-dialog-title"
                onCancel={() => setTrailer(null)}
                onClose={() => setTrailer(null)}
            >
                {trailer && (
                    <>
                        <div className="trailer-dialog-header">
                            <h2 id="trailer-dialog-title">{trailer.title} — Trailer</h2>
                            <button
                                type="button"
                                className="trailer-close-button"
                                aria-label="Close trailer"
                                onClick={() => {
                                    trailerDialogRef.current?.close();
                                    setTrailer(null);
                                }}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            </button>
                        </div>
                        <div className="trailer-frame">
                            <iframe
                                src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                                title={`${trailer.title} trailer`}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                    </>
                )}
            </dialog>
        </div>
    );
}

export default Home;
