import { useCallback, useEffect, useMemo, useState } from 'react';
import { MovieContext } from './MovieContext';

export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const storedFavorites = localStorage.getItem('favorites');
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = useCallback((movie) => {
        setFavorites((prevFavorites) => {
            if (!prevFavorites.some((fav) => fav.id === movie.id)) {
                return [...prevFavorites, movie];
            }
            return prevFavorites;
        });
    }, [setFavorites]);

    const removeFavorite = useCallback((movieId) => {
        setFavorites((prevFavorites) =>
            prevFavorites.filter((fav) => fav.id !== movieId)
        );
    }, [setFavorites]);

    const isFavorite = useCallback((movieId) => {
        return favorites.some((fav) => fav.id === movieId);
    }, [favorites]);

    const value = useMemo(() => ({
        favorites,
        setFavorites,
        addFavorite,
        removeFavorite,
        isFavorite,
    }), [favorites, setFavorites, addFavorite, removeFavorite, isFavorite]);

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};
