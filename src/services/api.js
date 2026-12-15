async function fetchTmdb(endpoint, params = {}, signal) {
    const query = new URLSearchParams({ ...params, path: endpoint });
    const response = await fetch(`/api/tmdb?${query}`, { signal });

    if (!response.ok) {
        const error = new Error(`TMDB request failed: ${response.status}`);
        error.status = response.status;
        throw error;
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

export const getMovieDetails = async (movieId, signal) => {
    const movie = await fetchTmdb(`/movie/${movieId}`, {}, signal);

    if (!Number.isInteger(movie?.id) || typeof movie.title !== "string") {
        throw new Error("TMDB response has no movie details");
    }

    return movie;
};

export function selectTrailerKey(videos = []) {
    const youtubeVideos = videos.filter(
        (video) => video.site === "YouTube" && typeof video.key === "string" && /^[\w-]{11}$/.test(video.key)
    );
    const trailer = youtubeVideos.find((video) => video.type === "Trailer" && video.official)
        ?? youtubeVideos.find((video) => video.type === "Trailer")
        ?? youtubeVideos.find((video) => video.type === "Teaser");

    return trailer?.key ?? null;
}

export const getMovieTrailer = async (movieId) => {
    const { results } = await fetchTmdb(`/movie/${movieId}/videos`);
    return selectTrailerKey(results);
};

export function getTmdbImage(path, size) {
    if (typeof path !== "string" || !/^\/[\w.-]+$/.test(path)) return null;
    return `https://image.tmdb.org/t/p/${size}${path}`;
}
