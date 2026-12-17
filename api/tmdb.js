import process from "node:process";
import { movieCategories } from "../src/services/movieCategories.js";

const categoryPaths = new Set(movieCategories.map(({ endpoint }) => endpoint));

export default {
    async fetch(request) {
        if (request.method !== "GET") {
            return Response.json({ error: "Method not allowed" }, {
                status: 405,
                headers: { Allow: "GET" },
            });
        }

        const { searchParams } = new URL(request.url);
        const path = searchParams.get("path");
        const isCategory = categoryPaths.has(path);
        const isSearch = path === "/search/movie";
        const isDetails = /^\/movie\/[1-9]\d*$/.test(path);
        const isVideos = /^\/movie\/[1-9]\d*\/videos$/.test(path);

        if (!isCategory && !isSearch && !isDetails && !isVideos) {
            return Response.json({ error: "Unknown TMDB endpoint" }, { status: 400 });
        }

        const apiKey = process.env.VITE_TMDB_API_KEY;
        if (!apiKey) {
            return Response.json({ error: "TMDB is not configured" }, { status: 500 });
        }

        const upstream = new URL(`https://api.themoviedb.org/3${path}`);
        upstream.searchParams.set("api_key", apiKey);

        if (isCategory) upstream.searchParams.set("page", searchParams.get("page") ?? "1");
        if (isSearch) upstream.searchParams.set("query", searchParams.get("query") ?? "");
        if (isDetails) upstream.searchParams.set("append_to_response", "credits,videos,release_dates,reviews,similar");

        try {
            const response = await fetch(upstream, { signal: AbortSignal.timeout(8000) });
            if (!response.ok) {
                return Response.json({ error: "TMDB request failed" }, { status: response.status });
            }
            return Response.json(await response.json());
        } catch {
            return Response.json({ error: "TMDB could not be reached" }, { status: 502 });
        }
    },
};
