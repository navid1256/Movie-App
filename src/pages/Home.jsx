import { useEffect, useRef, useState } from "react";
import MovieCard from "../components/MovieCard";
import MovieCarousel from "../components/MovieCarousel";
import { useMovieList } from "../hooks/useMovieList";
import { getMovieTrailer, searchMovies } from "../services/api";
import { movieCategories } from "../services/movieCategories";
import HomeHero from "../components/HomeHero";
import "../assets/css/Home.css";

const popularCategory = movieCategories.find(({ slug }) => slug === "popular");

function CategoryCarousel({ category }) {
    const list = useMovieList(category.endpoint);
    return <MovieCarousel category={category} list={list} />;
}

function Home() {
    const popularList = useMovieList(popularCategory.endpoint);
    const [searchQuery, setSearchQuery] = useState("");
    const [heroIndex, setHeroIndex] = useState(0);
    const [movies, setMovies] = useState([]);
    const [activeSearch, setActiveSearch] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [trailer, setTrailer] = useState(null);
    const [trailerLoading, setTrailerLoading] = useState(false);
    const [trailerError, setTrailerError] = useState("");
    const trailerDialogRef = useRef(null);

    const heroMovies = popularList.movies.filter((movie) => movie.backdrop_path || movie.poster_path);

    useEffect(() => {
        if (heroMovies.length < 2) return undefined;

        const intervalId = window.setInterval(() => {
            setHeroIndex((currentIndex) => (currentIndex + 1) % heroMovies.length);
        }, 7000);

        return () => window.clearInterval(intervalId);
    }, [heroMovies.length]);

    const featuredMovie = heroMovies[heroIndex];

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
        setActiveSearch(query);
        setError(null);
        if (!query) return;

        setLoading(true);

        try {
            setMovies(await searchMovies(query));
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

    return (
        <div className="home">
            <HomeHero
                featuredMovie={featuredMovie}
                onWatchTrailer={handleWatchTrailer}
                trailerLoading={trailerLoading}
                trailerError={trailerError}
                searchQuery={searchQuery}
                onSearchQueryChange={(event) => setSearchQuery(event.target.value)}
                onSearch={handleSearch}
                searchLoading={loading}
            />
            <div className="home-results">
                <div hidden={Boolean(activeSearch)}>
                    {movieCategories.map((category) => (
                        category === popularCategory
                            ? <MovieCarousel key={category.slug} category={category} list={popularList} />
                            : <CategoryCarousel key={category.slug} category={category} />
                    ))}
                </div>

                {activeSearch && (
                    <section aria-labelledby="movie-results-heading">
                        <div className="results-heading">
                            <h2 id="movie-results-heading">Search Results</h2>
                            <p>Showing results for “{activeSearch}”</p>
                        </div>
                        {loading && <output className="home-status">Loading movies...</output>}
                        {error && <p className="home-error" role="alert">{error}</p>}
                        {!loading && !error && (movies.length > 0 ? (
                            <div className="movies-grid">
                                {movies.map((movie) => (
                                    <MovieCard movie={movie} key={movie.id} />
                                ))}
                            </div>
                        ) : <output className="home-status">No movies found.</output>)}
                    </section>
                )}
            </div>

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
