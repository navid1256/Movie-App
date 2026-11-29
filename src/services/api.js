async function fetchTmdb(endpoint, params = {}, signal) {
    const query = new URLSearchParams({
        ...params,
        api_key: import.meta.env.VITE_TMDB_API_KEY,
    });
    const response = await fetch(`${import.meta.env.VITE_TMDB_BASE_URL}${endpoint}?${query}`, { signal });

    if (!response.ok) {
        throw new Error(`TMDB request failed: ${response.status}`);
    }

    return response.json();
}

export const getMovieList = async (endpoint, page, signal) => {
    const data = await fetchTmdb(endpoint, { page }, signal);
    if (!Array.isArray(data?.results)) {
        throw new Error("TMDB response has no movie list");
    }
    return data;
};

export const searchMovies = async (query) => {
    const { results } = await fetchTmdb("/search/movie", { query });
    return results;
};

export const getMovieTrailer = async (movieId) => {
    const { results } = await fetchTmdb(`/movie/${movieId}/videos`);
    const trailer = results.find(
        (video) => video.site === "YouTube" && video.type === "Trailer" && video.official
    ) ?? results.find(
        (video) => video.site === "YouTube" && video.type === "Trailer"
    ) ?? results.find(
        (video) => video.site === "YouTube" && video.type === "Teaser"
    );

    return trailer?.key ?? null;
};
