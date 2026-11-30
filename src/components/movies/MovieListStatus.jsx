export default function MovieListStatus({ loading, error, movies, retry, emptyMessage = "No movies found." }) {
    if (loading) return <p className="catalog-status" role="status">Loading movies...</p>;

    if (error) {
        return (
            <div className="catalog-status">
                <p className="catalog-error" role="alert">Couldn’t load movies.</p>
                <button className="catalog-action" type="button" onClick={retry}>Try Again</button>
            </div>
        );
    }

    if (movies.length === 0) {
        return <p className="catalog-status" role="status">{emptyMessage}</p>;
    }

    return null;
}
