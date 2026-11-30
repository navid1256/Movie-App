import './assets/css/App.css'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import MovieCategory from './pages/MovieCategory'
import MovieDetails from './pages/MovieDetails'
import { movieCategories } from './services/movieCategories'
import { Routes, Route, useLocation } from "react-router-dom"
import NavBar from './components/layout/NavBar'
import Footer from './components/layout/Footer'
import { MovieProvider } from './contexts/MovieProvider'


function App() {
  const { pathname } = useLocation();
  const hasHero = pathname === "/" || /^\/movies\/[1-9]\d*\/?$/.test(pathname);
  const isFullWidth = hasHero || pathname.startsWith("/movies/") || /^\/favorites\/?$/i.test(pathname);

  return (
    <MovieProvider>
      <div className="app-shell">
        <NavBar />
        <main className={`main-content${isFullWidth ? " main-content--full-width" : ""}${hasHero ? " main-content--hero" : ""}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/movies/:movieId" element={<MovieDetails />} />
            {movieCategories.map((category) => (
              <Route
                key={category.slug}
                path={`/movies/${category.slug}`}
                element={<MovieCategory key={category.slug} category={category} />}
              />
            ))}
          </Routes>
        </main>
        <Footer />
      </div>
    </MovieProvider>
  )

}

export default App
