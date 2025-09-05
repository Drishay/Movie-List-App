// This component displays a user's list of favorite movies.
import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

// The Favorites component.
function Favorites() {
    // Access the 'favorites' array from the MovieContext using the custom hook.
    const { favorites } = useMovieContext();

    // Check if the favorites array has any movies.
    if (favorites && favorites.length > 0) {
        // If there are movies, render the list.
        return (
            // The main container for the favorites page.
            <div className="favorites">
                {/* A heading for the section. */}
                <h2>Your Favorites</h2>

                {/* The grid layout for displaying movie cards. */}
                <div className="movies-grid">
                    {/* Map over the 'favorites' array to create a 'MovieCard' component for each movie. */}
                    {favorites.map((movie) => (
                        // We pass the movie object as a prop and use the movie's ID as a unique key for React.
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        );
    } else {
        // If the favorites array is empty or null, display a message.
        return (
            // The container for the "no favorites" message.
            <div className="favorite-empty">
                {/* The heading for the empty state. */}
                <h2>No Favorites</h2>
                {/* A paragraph to prompt the user to add movies. */}
                <p>Start adding movies</p>
            </div>
        );
    }
}

// Export the component for use in the main application.
export default Favorites;