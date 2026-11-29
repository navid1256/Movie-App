import './assets/css/App.css'
// import MovieCard from './components/MovieCard'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import MovieCategory from './pages/MovieCategory'
import { movieCategories } from './services/movieCategories'
import { Routes, Route, useLocation } from "react-router-dom"
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieProvider'


function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isFullWidth = isHome || pathname.startsWith("/movies/");

  return (
    <MovieProvider>
      <div className="app-shell">
        <NavBar />
        <main className={`main-content${isFullWidth ? " main-content--full-width" : ""}${isHome ? " main-content--home" : ""}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            {movieCategories.map((category) => (
              <Route
                key={category.slug}
                path={`/movies/${category.slug}`}
                element={<MovieCategory key={category.slug} category={category} />}
              />
            ))}
          </Routes>
        </main>
      </div>
    </MovieProvider>
  )

}

export default App
