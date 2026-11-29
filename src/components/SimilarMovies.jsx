import { CarouselTrack } from "./MovieCarousel";

export default function SimilarMovies({ movies = [] }) {
    return (
        <section className="movie-details-section movie-details-similar" aria-labelledby="movie-similar-heading">
            <h2 id="movie-similar-heading">Similar Films</h2>
            {movies.length > 0 ? (
                <CarouselTrack id="movie-similar-films" movies={movies} title="Similar Films" />
            ) : <p className="movie-details-muted">No similar films found on TMDB.</p>}
        </section>
    );
}
