
export const getPopularMovies = async () => {
    const response = await fetch(`${import.meta.env.VITE_TMDB_BASE_URL}/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}`);
    const data = await response.json();
    return data.results;
}

export const searchMovies = async (query) => {
    const response = await fetch(`${import.meta.env.VITE_TMDB_BASE_URL}/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}

export const getMovieTrailer = async (movieId) => {
    const response = await fetch(
        `${import.meta.env.VITE_TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${import.meta.env.VITE_TMDB_API_KEY}`
    );

    if (!response.ok) {
        throw new Error(`TMDB trailer request failed: ${response.status}`);
    }

    const { results } = await response.json();
    const trailer = results.find(
        (video) => video.site === "YouTube" && video.type === "Trailer" && video.official
    ) ?? results.find(
        (video) => video.site === "YouTube" && video.type === "Trailer"
    ) ?? results.find(
        (video) => video.site === "YouTube" && video.type === "Teaser"
    );

    return trailer?.key ?? null;
};
