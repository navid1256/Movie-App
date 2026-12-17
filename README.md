# Movie App

Movie App is a React movie discovery site powered by The Movie Database (TMDB). Browse what's trending, search by title, watch trailers, and save films to your Favorites.

**[Open the live demo on Vercel](https://movie-app-ruddy-nine.vercel.app/)**

## Features

- **Browse films** in five Home carousels covering Trending This Week, Popular Movies, Now Playing, Top Rated, and Upcoming. Use **View All** to open a paginated category.
- **Search by title** from the Home page.
- **Explore movie details** with a synopsis, genres, TMDB ratings, cast and crew, recent reviews, and similar films. Play a YouTube trailer when one is available.
- **Save favorites** using the heart on a movie card or detail page. The list persists across reloads in the same browser and site through `localStorage`.

The app uses React, React Router, Vite, JavaScript, and CSS. The browser requests movie data from `/api/tmdb`, and the Vercel Function calls the TMDB v3 API with a server-side key.

## Run locally

Use Node.js 20.19 or later on the 20.x line, or Node.js 22.12 or newer. You'll also need npm and a [TMDB v3 API key](https://developer.themoviedb.org/docs/authentication-application).

1. Clone the repository and install dependencies.

   ```sh
   git clone https://github.com/navid1256/Movie-App.git
   cd Movie-App
   npm ci
   ```

2. Create `.env.local` in the project root using [`.env.example`](.env.example). On PowerShell, use `Copy-Item .env.example .env.local`. Replace the placeholder with your **API Key** from TMDB's API settings.

   ```dotenv
   VITE_TMDB_API_KEY=your_api_key_here
   ```

   Keep `.env.local` out of Git. The Function reads `VITE_TMDB_API_KEY` from its server environment. The Vite configuration disables exposing environment variables to the frontend.

3. Run the app and its Function with the Vercel CLI. Select your existing Vercel project when linking and open the URL printed by `vercel dev`.

   ```sh
   npx vercel login
   npx vercel link
   npx vercel dev
   ```

   Open `/api/tmdb?path=%2Fmovie%2Fpopular&page=1` on the local URL and check that the JSON response contains `results`. [Vercel local development](https://vercel.com/docs/cli/dev)

## Build and preview

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with ESLint. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the static frontend bundle locally after building. |

## Deploy to Vercel

1. Import the Git repository into Vercel. Use the **Vite** preset and the repository root as the project root.
2. Set `VITE_TMDB_API_KEY` under **Settings → Environment Variables**. Select Production and add Preview if you use preview deployments.
3. Deploy with `npm run build` as the build command and `dist` as the output directory.

The rewrite in [`vercel.json`](vercel.json) serves `index.html` for client-side routes, so React Router can handle direct links and refreshes on pages such as `/favorites` and `/movies/1726`. After deploying, check the Home page and open a movie URL directly. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas)

If `/api/tmdb` returns `TMDB is not configured`, check the variable name and environment, then redeploy so the Function receives the updated settings. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Project structure

| Path | Contents |
| --- | --- |
| [`src/pages/`](src/pages) | Home, category, movie detail, and Favorites routes. |
| [`src/components/`](src/components) | Shared layout, movie cards, carousels, hero sections, and trailer dialog. |
| [`src/services/`](src/services) | Frontend API requests and movie category definitions. |
| [`api/tmdb.js`](api/tmdb.js) | Vercel Function that calls the TMDB API. |
| [`src/hooks/`](src/hooks) | Movie list loading and pagination support. |
| [`src/contexts/`](src/contexts) | Shared Favorites state and browser storage. |
| [`src/assets/css/`](src/assets/css) | Global and component styles. |

## Credits

Movie data and images are provided by [The Movie Database (TMDB)](https://www.themoviedb.org/). Trailers are embedded from YouTube when available.
