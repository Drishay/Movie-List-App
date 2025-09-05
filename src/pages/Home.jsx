// This component represents the Home page of the movie application.
// It displays a search bar and a grid of movies, initially showing popular movies.
import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
    // State to hold the user's search query.
    const [searchQuery, setSearchQuery] = useState("");
    // State to store the list of movies to be displayed.
    const [movies, setMovies] = useState([]);
    // State for handling and displaying errors during API calls.
    const [error, setError] = useState(null);
    // State to manage the loading status, useful for showing a loading indicator.
    const [loading, setloading] = useState(true);

    // useEffect hook to fetch and display popular movies when the component first mounts.
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                // Call the API function to get popular movies.
                const PopularMovies = await getPopularMovies();
                // Update the state with the fetched movies.
                setMovies(PopularMovies);
            } catch (err) {
                // Log the error for debugging purposes.
                console.log(err);
                // Set an error message to be displayed to the user.
                setError("Failed to load movies...");
            } finally {
                // Set loading to false once the operation is complete, regardless of success or failure.
                setloading(false);
            }
        };

        // Call the async function to start loading the movies.
        loadPopularMovies();
        // The empty dependency array `[]` ensures this effect runs only once when the component mounts.
    }, []);

    // Function to handle the form submission for searching movies.
    const handlesearch = async (e) => {
        e.preventDefault(); // Prevents the default form submission behavior (page reload).

        // If the search query is empty or just whitespace, do nothing.
        if (!searchQuery.trim()) return;

        // If a search is already in progress, prevent a new one from starting.
        if (loading) return;

        // Set loading to true to show the loading indicator.
        setloading(true);
        try {
            // Call the API function to search for movies based on the query.
            const searchResults = await searchMovies(searchQuery);
            // Update the movies state with the search results.
            setMovies(searchResults);
            // Clear any previous error messages.
            setError(null);
        } catch (err) {
            console.log(err);
            setError("Failed to search movies");
        } finally {
            // Set loading to false after the search is complete.
            setloading(false);
        }
    };

    return (
        // The main container for the home page.
        <div className="home">
            {/* The search form with an onSubmit handler. */}
            <form onSubmit={handlesearch} className="search-form">
                {/* The search input field. */}
                <input
                    type="text"
                    placeholder="search for movies..."
                    className="search-input"
                    // The input value is controlled by the 'searchQuery' state.
                    value={searchQuery}
                    // The onChange handler updates the 'searchQuery' state as the user types.
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {/* The submit button for the form. */}
                <button type="submit" className="search-button">
                    Search
                </button>
            </form>

            {/* Conditionally render an error message if the 'error' state is not null. */}
            {error && <div className="error-message">{error}</div>}

            {/* Conditionally render a loading message or the movie grid based on the 'loading' state. */}
            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                // The grid that displays the movie cards.
                <div className="movies-grid">
                    {/* Map over the 'movies' array to render a MovieCard for each movie. */}
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}
        </div>
    );
}

// Export the component for use in the main application.
export default Home;