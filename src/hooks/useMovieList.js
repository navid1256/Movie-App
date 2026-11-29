import { useEffect, useState } from "react";
import { getMovieList } from "../services/api";

export const MAX_MOVIE_PAGE = 500;

const loadingState = { movies: [], totalPages: 1, loading: true, error: false };

export function useMovieList(endpoint, page = 1) {
    const [attempt, setAttempt] = useState(0);
    const [result, setResult] = useState(null);
    const requestKey = `${endpoint}:${page}:${attempt}`;

    useEffect(() => {
        const controller = new AbortController();

        getMovieList(endpoint, page, controller.signal)
            .then(({ results, total_pages }) => {
                if (controller.signal.aborted) return;

                setResult({
                    requestKey,
                    movies: results,
                    totalPages: Math.min(total_pages ?? 1, MAX_MOVIE_PAGE),
                    loading: false,
                    error: false,
                });
            })
            .catch(() => {
                if (controller.signal.aborted) return;
                setResult({ ...loadingState, requestKey, loading: false, error: true });
            });

        return () => controller.abort();
    }, [endpoint, page, requestKey]);

    return {
        ...(result?.requestKey === requestKey ? result : loadingState),
        retry: () => setAttempt((current) => current + 1),
    };
}
