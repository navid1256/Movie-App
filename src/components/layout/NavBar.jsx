import { Link, NavLink } from "react-router-dom"
import "../../assets/css/Navbar.css"

function NavBar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand" aria-label="Movie App home">
                <span>Movie</span> <span className="brand-accent">App</span>
            </Link>
            <div className="navbar-links">
                <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
                    Home
                </NavLink>
                <NavLink to="/favorites" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
                    Favorites
                </NavLink>
            </div>
        </nav>
    );
}

export default NavBar
