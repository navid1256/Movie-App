import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../services/api";
import "../assets/css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);

            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
                setError(null);
            } catch (error) {
                console.error("Error fetching popular movies:", error);
                setError("Failed to fetch popular movies. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    const handleSearch = async (event) => {
        event.preventDefault();
        if (!searchQuery.trim()) {
            setError("Please enter a search query.");
            return;
        }
        if (loading) {
            return; // Prevent multiple searches while loading
        }

        setLoading(true)
        try {
            const searchResults = await searchMovies(searchQuery.trim());
            setMovies(searchResults);
            setError(null);

        } catch (error) {
            console.error("Error searching movies:", error);
            setError("Failed to search movies. Please try again later.");
        } finally {
            setLoading(false);
        }
        setSearchQuery(null);

        try {
            const results = searchQuery.trim()
                ? await searchMovies(searchQuery.trim())
                : await getPopularMovies();
            setMovies(results);
        } catch (error) {
            console.error("Error searching movies:", error);
            setError("Failed to search movies. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search for movies..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                />
                <button type="submit" className="search-button">
                    Search
                </button>
            </form>

            {loading ? <div className="loading">Loading...</div> :
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>}
            {error && <p role="alert">{error}</p>}


        </div>
    );
}

export default Home;