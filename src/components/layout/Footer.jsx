import { Link } from "react-router-dom";
import "../../assets/css/Footer.css";

const footerLinks = [
    { to: "/", label: "Home" },
    { to: "/movies/trending", label: "Trending" },
    { to: "/movies/top-rated", label: "Top Rated" },
    { to: "/favorites", label: "Favorites" },
];

function scrollToPageTop(event) {
    const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!event.defaultPrevented && !opensElsewhere) window.scrollTo(0, 0);
}

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <div className="site-footer-top">
                    <Link to="/" className="navbar-brand" aria-label="Movie App home" onClick={scrollToPageTop}>
                        <span>Movie</span> <span className="brand-accent">App</span>
                    </Link>
                    <nav className="site-footer-links" aria-label="Footer">
                        {footerLinks.map(({ to, label }) => (
                            <Link key={to} to={to} className="site-footer-link" onClick={scrollToPageTop}>
                                {label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="site-footer-meta">
                    <span>© {new Date().getFullYear()} Movie App</span>
                    <span>
                        Film data and images from{" "}
                        <a className="site-footer-source" href="https://www.themoviedb.org/">TMDB</a>
                    </span>
                </div>
            </div>
        </footer>
    );
}
