import { getTmdbImage } from "../../services/api";
import MovieAvatar from "./MovieAvatar";

const reviewDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function ReviewCard({ review }) {
    const author = review.author || review.author_details?.username || "TMDB member";
    const avatarPath = review.author_details?.avatar_path;
    const avatar = avatarPath?.startsWith("/https://secure.gravatar.com/avatar/")
        ? avatarPath.slice(1)
        : getTmdbImage(avatarPath, "w185");
    const rating = review.author_details?.rating;
    const publishedAt = Date.parse(review.created_at);

    return (
        <article className="movie-details-review">
            <div className="movie-details-review-header">
                <MovieAvatar name={author} src={avatar} />
                <div className="movie-details-review-author">
                    <h3>{author}</h3>
                    {Number.isFinite(publishedAt) && (
                        <time className="movie-details-muted" dateTime={review.created_at}>
                            {reviewDate.format(publishedAt)}
                        </time>
                    )}
                </div>
                {Number.isFinite(rating) && <span className="movie-details-review-score">★ {rating}/10</span>}
            </div>
            <p className="movie-details-review-excerpt">{review.content?.trim()}</p>
            {review.id && (
                <a
                    href={`https://www.themoviedb.org/review/${encodeURIComponent(review.id)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read full review by ${author} on TMDB`}
                >
                    Read full review
                </a>
            )}
        </article>
    );
}

export function MovieRating({ average, voteCount }) {
    return (
        <section className="movie-details-section" aria-labelledby="movie-ratings-heading">
            <h2 id="movie-ratings-heading">Rating &amp; Reviews</h2>
            {voteCount > 0 && Number.isFinite(average) ? (
                <div className="movie-details-rating">
                    <span aria-hidden="true">★</span>
                    <strong>{average.toFixed(1)}<small>/10</small></strong>
                    <span className="movie-details-muted">TMDB · {voteCount.toLocaleString("en-US")} {voteCount === 1 ? "vote" : "votes"}</span>
                </div>
            ) : <p className="movie-details-muted">No TMDB ratings yet.</p>}
        </section>
    );
}

export default function MovieReviews({ reviews = [] }) {
    const latestReviews = [...reviews]
        .sort((first, second) => (Date.parse(second.created_at) || 0) - (Date.parse(first.created_at) || 0))
        .slice(0, 2);

    return (
        <section className="movie-details-section" aria-labelledby="movie-reviews-heading">
            <h2 id="movie-reviews-heading">Recent Reviews</h2>
            {latestReviews.length ? (
                <div className="movie-details-reviews">
                    {latestReviews.map((review) => <ReviewCard key={review.id} review={review} />)}
                </div>
            ) : <p className="movie-details-muted">No TMDB reviews yet.</p>}
        </section>
    );
}
