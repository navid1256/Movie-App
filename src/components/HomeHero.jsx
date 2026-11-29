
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

export default function HomeHero({
    featuredMovie,
    onWatchTrailer,
    trailerLoading,
    trailerError,
    searchQuery,
    onSearchQueryChange,
    onSearch,
    searchLoading,
}) {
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
    const heroDescription = featuredMovie?.overview
        || "Explore popular movies and find your next favorite.";

    return (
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
                        onClick={onWatchTrailer}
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
                <form className="search-form" role="search" onSubmit={onSearch}>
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
                        onChange={onSearchQueryChange}
                    />
                    <button type="submit" className="search-button" disabled={searchLoading}>
                        Search
                    </button>
                </form>
            </div>
        </section>
    );
}