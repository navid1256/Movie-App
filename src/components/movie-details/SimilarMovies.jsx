import MovieCarousel from "../movies/MovieCarousel";

const similarFilmsCategory = { slug: "similar-films", title: "Similar Films" };

export default function SimilarMovies({ movies = [] }) {
    return (
        <div className="movie-details-section movie-details-similar">
            <MovieCarousel
                category={similarFilmsCategory}
                list={{ movies, loading: false }}
                showViewAll={false}
                emptyMessage="No similar films found on TMDB."
            />
        </div>
    );
}
