import { useState } from "react";

export default function MovieAvatar({ name, src }) {
    const [failedSrc, setFailedSrc] = useState(null);
    const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("");

    return (
        <span className="movie-details-avatar" aria-hidden="true">
            {src && src !== failedSrc ? (
                <img src={src} alt="" loading="lazy" onError={() => setFailedSrc(src)} />
            ) : initials}
        </span>
    );
}
