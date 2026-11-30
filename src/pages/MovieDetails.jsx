import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import MovieCast from "../components/movie-details/MovieCast";
import MovieDetailsHero from "../components/movie-details/MovieDetailsHero";
import MovieReviews, { MovieRating } from "../components/movie-details/MovieReviews";
import SimilarMovies from "../components/movie-details/SimilarMovies";
import TrailerDialog from "../components/trailer/TrailerDialog";
import { getMovieDetails, selectTrailerKey } from "../services/api";
import "../assets/css/MovieDetails.css";

function MovieDetails({ movieId }) {
    const validId = /^[1-9]\d*$/.test(movieId);
    const [result, setResult] = useState({ status: validId ? "loading" : "missing" });
    const [attempt, setAttempt] = useState(0);
    const [trailer, setTrailer] = useState(null);
    const headingRef = useRef(null);

    useEffect(() => {
        if (!validId) return;
        const controller = new AbortController();

        getMovieDetails(movieId, controller.signal)
            .then((movie) => {
                if (!controller.signal.aborted) setResult({ status: "ready", movie });
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setResult({ status: error.status === 404 ? "missing" : "error" });
                }
            });

        return () => controller.abort();
    }, [movieId, validId, attempt]);

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        headingRef.current?.focus({ preventScroll: true });
    }, [result.status]);

    function retry() {
        setResult({ status: "loading" });
        setAttempt((current) => current + 1);
    }

    if (result.status !== "ready") {
        return (
            <div className="movie-details movie-details-state">
                <div className="movie-details-inner">
                    {result.status === "loading" ? (
                        <p role="status">Loading movie details…</p>
                    ) : (
                        <>
                            <h1 ref={headingRef} tabIndex={-1}>
                                {result.status === "missing" ? "Movie not found" : "Couldn’t load movie details"}
                            </h1>
                            {result.status === "error" && (
                                <button className="catalog-action" type="button" onClick={retry}>Try Again</button>
                            )}
                        </>
                    )}
                </div>
            </div>
        );
    }

    const { movie } = result;
    const trailerKey = selectTrailerKey(movie.videos?.results ?? []);

    return (
        <div className="movie-details">
            <MovieDetailsHero
                movie={movie}
                headingRef={headingRef}
                onWatchTrailer={trailerKey ? () => setTrailer({ key: trailerKey, title: movie.title }) : undefined}
            />
            <div className="movie-details-inner movie-details-body">
                <MovieRating average={movie.vote_average} voteCount={movie.vote_count} />
                <MovieCast cast={movie.credits?.cast ?? []} crew={movie.credits?.crew ?? []} />
                <MovieReviews reviews={movie.reviews?.results ?? []} />
                <SimilarMovies movies={movie.similar?.results ?? []} />
            </div>
            <TrailerDialog trailer={trailer} onClose={() => setTrailer(null)} />
        </div>
    );
}

export default function MovieDetailsPage() {
    const { movieId } = useParams();
    return <MovieDetails key={movieId} movieId={movieId} />;
}
