import './assets/css/App.css'
// import MovieCard from './components/MovieCard'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import { Routes, Route, useLocation } from "react-router-dom"
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieProvider'


function App() {
  const isHome = useLocation().pathname === "/";

  return (
    <MovieProvider>
      <div className={`app-shell${isHome ? " app-shell--home" : ""}`}>
        <NavBar />
        <main className={`main-content${isHome ? " main-content--home" : ""}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  )

}

export default App
