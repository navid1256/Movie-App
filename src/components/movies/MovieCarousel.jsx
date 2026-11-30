import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";
import MovieListStatus from "./MovieListStatus";
import "../../assets/css/MovieCatalog.css";

function CarouselTrack({ movies, title, id }) {
    const trackRef = useRef(null);
    const [canScrollBack, setCanScrollBack] = useState(false);
    const [canScrollForward, setCanScrollForward] = useState(false);

    useEffect(() => {
        const track = trackRef.current;

        function updateControls() {
            setCanScrollBack(track.scrollLeft > 1);
            setCanScrollForward(track.scrollLeft < track.scrollWidth - track.clientWidth - 1);
        }

        const observer = new ResizeObserver(updateControls);
        observer.observe(track);
        track.addEventListener("scroll", updateControls, { passive: true });

        return () => {
            observer.disconnect();
            track.removeEventListener("scroll", updateControls);
        };
    }, []);

    function scroll(direction) {
        const track = trackRef.current;
        const [first, second] = track.children;
        if (!second) return;

        const firstSlide = first.getBoundingClientRect();
        const slideStep = second.getBoundingClientRect().left - firstSlide.left;
        const spaceAfterFirstSlide = Math.max(0, track.getBoundingClientRect().width - firstSlide.width);
        const visibleSlides = 1 + Math.floor(spaceAfterFirstSlide / slideStep);

        track.scrollBy({ left: direction * visibleSlides * slideStep });
    }

    return (
        <div className="carousel">
            <button
                className="carousel-arrow carousel-arrow--previous"
                type="button"
                aria-label={`Previous films in ${title}`}
                aria-controls={id}
                aria-disabled={!canScrollBack}
                tabIndex={canScrollBack ? 0 : -1}
                onClick={() => canScrollBack && scroll(-1)}
            />
            <button
                className="carousel-arrow carousel-arrow--next"
                type="button"
                aria-label={`Next films in ${title}`}
                aria-controls={id}
                aria-disabled={!canScrollForward}
                tabIndex={canScrollForward ? 0 : -1}
                onClick={() => canScrollForward && scroll(1)}
            />
            <ul
                id={id}
                className="carousel-track"
                aria-label={`${title} film cards`}
                ref={trackRef}
            >
                {movies.map((movie) => (
                    <li className="carousel-slide" key={movie.id}>
                        <MovieCard movie={movie} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function CarouselSkeleton({ title }) {
    return (
        <>
            <output className="catalog-skeleton-announcement">
                Loading {title} movies...
            </output>
            <div className="carousel-track" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                    <div className="carousel-slide" key={index}>
                        <div className="movie-card-skeleton">
                            <div className="movie-card-skeleton__poster" />
                            <div className="movie-card-skeleton__details">
                                <div className="movie-card-skeleton__line movie-card-skeleton__line--title" />
                                <div className="movie-card-skeleton__line movie-card-skeleton__line--meta" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default function MovieCarousel({ category, list, showViewAll = true, emptyMessage }) {
    const { slug, title } = category;
    const headingId = `category-${slug}`;

    return (
        <section className="movie-shelf" aria-labelledby={headingId} aria-busy={list.loading}>
            <header className="movie-shelf-header">
                <h2 id={headingId}>{title}</h2>
                {showViewAll && (
                    <Link className="catalog-action" to={`/movies/${slug}`} aria-label={`View all ${title}`}>
                        View All
                    </Link>
                )}
            </header>
            {list.loading ? (
                <CarouselSkeleton title={title} />
            ) : (
                <>
                    <MovieListStatus {...list} emptyMessage={emptyMessage} />
                    {list.movies.length > 0 && (
                        <CarouselTrack id={`carousel-${slug}`} movies={list.movies} title={title} />
                    )}
                </>
            )}
        </section>
    );
}
