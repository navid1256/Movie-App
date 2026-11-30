import { useEffect, useId, useRef } from "react";
import "../../assets/css/MovieTrailer.css";

export default function TrailerDialog({ trailer, onClose }) {
    const dialogRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (trailer && !dialog.open) dialog.showModal();
    }, [trailer]);

    return (
        <dialog
            ref={dialogRef}
            className="trailer-dialog"
            aria-labelledby={titleId}
            onClose={onClose}
        >
            {trailer && (
                <>
                    <div className="trailer-dialog-header">
                        <h2 id={titleId}>{trailer.title} — Trailer</h2>
                        <button
                            type="button"
                            className="trailer-close-button"
                            aria-label="Close trailer"
                            onClick={() => dialogRef.current.close()}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m6 6 12 12M18 6 6 18" />
                            </svg>
                        </button>
                    </div>
                    <div className="trailer-frame">
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                            title={`${trailer.title} trailer`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                </>
            )}
        </dialog>
    );
}
