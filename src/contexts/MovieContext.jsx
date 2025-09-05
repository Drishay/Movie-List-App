// This file creates a React context to manage a list of favorite movies.
import { createContext, useState, useContext, useEffect } from "react";

// 1. Create a new context. This will hold the favorite movies state and related functions.
const MovieContext = createContext();

// 2. A custom hook to easily access the context values.
// This is a common pattern to simplify consuming the context in other components.
export const useMovieContext = () => useContext(MovieContext);

// 3. The MovieProvider component. This component wraps other components and provides them with the context.
// It uses React's state and effects to manage the 'favorites' data.
export const MovieProvider = ({ children }) => {
    // State hook to hold the array of favorite movies. It's initialized as an empty array.
    const [favorites, setFavorites] = useState([]);

    // 4. useEffect hook to load favorites from localStorage when the component mounts.
    // The empty dependency array `[]` ensures this effect runs only once.
    useEffect(() => {
        // Retrieve the "favorites" string from localStorage.
        const storedFavs = localStorage.getItem("favorites");

        // If data exists, parse the JSON string and set the 'favorites' state.
        if (storedFavs) {
            setFavorites(JSON.parse(storedFavs));
        }
    }, []);

    // 5. useEffect hook to save favorites to localStorage whenever the 'favorites' state changes.
    // The dependency array `[favorites]` ensures this effect runs every time 'favorites' is updated.
    useEffect(() => {
        // Convert the 'favorites' array to a JSON string and save it to localStorage.
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    // 6. Function to add a new movie to the favorites list.
    const addToFavorites = (movie) => {
        // Use the spread operator to create a new array with all previous favorites plus the new movie.
        setFavorites(prev => [...prev, movie]);
    };

    // 7. Function to remove a movie from the favorites list using its ID.
    const removeFromFavorites = (movieId) => {
        // Use the 'filter' method to create a new array that excludes the movie with the given ID.
        setFavorites(prev => prev.filter(movie => movie.id !== movieId));
    };

    // 8. Function to check if a movie is in the favorites list.
    const isFavorite = (movieId) => {
        // Use the 'some' method to efficiently check if any movie in the array has the given ID.
        return favorites.some(movie => movie.id === movieId);
    };

    // 9. The 'value' object that will be passed down to all consuming components.
    // It contains the state and the functions to modify that state.
    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    };

    // 10. The Provider component that wraps 'children' and passes the 'value' to them.
    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};