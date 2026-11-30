import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/movies/MovieCard";
import MovieListStatus from "../components/movies/MovieListStatus";
import { MAX_MOVIE_PAGE, useMovieList } from "../hooks/useMovieList";
import "../assets/css/MovieCatalog.css";

export default function MovieCategory({ category }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const requestedPage = Number(searchParams.get("page"));
    const page = Number.isInteger(requestedPage) && requestedPage > 0
        ? Math.min(requestedPage, MAX_MOVIE_PAGE)
        : 1;
    const list = useMovieList(category.endpoint, page);
    const headingRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        headingRef.current.focus({ preventScroll: true });
    }, [page]);

    function goToPage(nextPage) {
        setSearchParams(nextPage === 1 ? {} : { page: String(nextPage) });
    }

    return (
        <section className="catalog-page" aria-labelledby="category-heading">
            <header className="catalog-page-header">
                <h1 id="category-heading" ref={headingRef} tabIndex={-1}>{category.title}</h1>
            </header>
            <MovieListStatus {...list} />
            {list.movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} titleTag="h2" />
            ))}
            {(list.totalPages > 1 || page > 1) && (
                <nav className="catalog-pagination" aria-label="Movie pages">
                    <button className="catalog-action" type="button" disabled={page === 1} onClick={() => goToPage(page - 1)}>
                        Previous
                    </button>
                    <span>Page {page}{list.totalPages >= page && list.totalPages > 1 && ` of ${list.totalPages}`}</span>
                    <button className="catalog-action" type="button" disabled={page >= list.totalPages} onClick={() => goToPage(page + 1)}>
                        Next
                    </button>
                </nav>
            )}
        </section>
    );
}
