import { useState } from "react";
import { getTmdbImage } from "../../services/api";
import MovieFavoriteButton from "../movies/MovieFavoriteButton";
import WatchTrailerButton from "../trailer/WatchTrailerButton";

function formatRuntime(minutes) {
    if (!Number.isInteger(minutes) || minutes <= 0) return null;
    const hours = Math.floor(minutes / 60);
    return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

export default function MovieDetailsHero({ movie, headingRef, onWatchTrailer }) {
    const [showFullOverview, setShowFullOverview] = useState(false);
    const backdrop = getTmdbImage(movie.backdrop_path, "w1280");
    const poster = getTmdbImage(movie.poster_path, "w500");
    const year = movie.release_date?.slice(0, 4);
    const runtime = formatRuntime(movie.runtime);
    const releases = movie.release_dates?.results?.find((entry) => entry.iso_3166_1 === "US")?.release_dates ?? [];
    const certification = releases.find((release) => release.type === 3 && release.certification)?.certification
        ?? releases.find((release) => release.certification)?.certification;
    const overview = movie.overview || "No overview available.";
    const previewLength = 165;
    const hasLongOverview = overview.length > previewLength;
    const previewEnd = overview.lastIndexOf(" ", previewLength);
    const summary = hasLongOverview && !showFullOverview
        ? `${overview.slice(0, previewEnd > 0 ? previewEnd : previewLength)}…`
        : overview;
    const favoriteMovie = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
    };

    return (
        <section className="movie-details-hero" aria-labelledby="movie-details-heading">
            {backdrop && (
                <img className="movie-details-backdrop" src={backdrop} alt="" fetchPriority="high" />
            )}
            <div className="movie-details-inner movie-details-hero-content">
                <div className="movie-details-poster movie-poster">
                    {poster ? (
                        <img src={poster} alt={`${movie.title} poster`} />
                    ) : (
                        <div className="movie-poster-placeholder">Poster unavailable</div>
                    )}
                </div>
                <div className="movie-details-intro">
                    <h1 id="movie-details-heading" ref={headingRef} tabIndex={-1}>{movie.title}</h1>
                    <div className="movie-details-facts">
                        {year && <span>{year}</span>}
                        {runtime && <span>{runtime}</span>}
                        {certification && <span className="movie-details-certification">{certification} (US)</span>}
                    </div>
                    {movie.tagline && <p className="movie-details-tagline">{movie.tagline}</p>}
                    <p className="movie-details-overview">
                        <span id="movie-details-overview">{summary}</span>
                        {hasLongOverview && (
                            <>
                                {" "}
                                <button
                                    type="button"
                                    className="movie-details-overview-toggle"
                                    aria-controls="movie-details-overview"
                                    aria-expanded={showFullOverview}
                                    onClick={() => setShowFullOverview((current) => !current)}
                                >
                                    {showFullOverview ? "Show less" : "Read more"}
                                </button>
                            </>
                        )}
                    </p>
                </div>
                <MovieFavoriteButton movie={favoriteMovie} className="movie-details-favorite">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.8 8.6c0 4.4-8.8 9.6-8.8 9.6s-8.8-5.2-8.8-9.6a4.4 4.4 0 0 1 8.8-.7 4.4 4.4 0 0 1 8.8.7Z" />
                    </svg>
                    <span>Favorite</span>
                </MovieFavoriteButton>
                <div className="movie-details-actions">
                    <div className="movie-details-trailer">
                        {onWatchTrailer ? (
                            <WatchTrailerButton onClick={onWatchTrailer} />
                        ) : <p className="movie-details-muted">Trailer unavailable.</p>}
                    </div>
                    {movie.genres?.length > 0 && (
                        <ul className="movie-details-genres" aria-label="Genres">
                            {movie.genres.map((genre) => <li key={genre.id}>{genre.name}</li>)}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
