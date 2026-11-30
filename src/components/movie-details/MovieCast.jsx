import { getTmdbImage } from "../../services/api";
import MovieAvatar from "./MovieAvatar";

export default function MovieCast({ cast = [], crew = [] }) {
    const directors = crew.filter((person) => person.job === "Director");
    const people = [...directors, ...cast.slice(0, 6)];

    return (
        <section className="movie-details-section" aria-labelledby="movie-cast-heading">
            <h2 id="movie-cast-heading">Cast &amp; Crew</h2>
            {people.length ? (
                <ul className="movie-details-cast">
                    {people.map((person) => (
                        <li key={person.credit_id ?? `${person.id}-${person.job ?? person.character}`}>
                            <MovieAvatar name={person.name} src={getTmdbImage(person.profile_path, "w185")} />
                            <strong>{person.name}</strong>
                            <span className="movie-details-muted">{person.job ?? person.character}</span>
                        </li>
                    ))}
                </ul>
            ) : <p className="movie-details-muted">Cast and crew information unavailable.</p>}
        </section>
    );
}
