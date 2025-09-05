// This component displays a single movie card with its poster, title, and release year.
import { useMovieContext } from "../contexts/MovieContext";
import "../css/MovieCard.css";

// The MovieCard component receives a 'movie' object as a prop.
function MovieCard({ movie }) {
    // We use the 'useMovieContext' hook to access the favorite movies data and functions.
    const { favorites, isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();

    // Check if the current movie is already in the favorites list.
    const favorite = isFavorite(movie.id);

    // This function handles the click event on the favorite button.
    function onFavoriteClick(e) {
        e.preventDefault(); // Prevents the default button action.

        // If the movie is already a favorite, remove it; otherwise, add it.
        if (favorite) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    }

    return (
        // The main container for the movie card.
        <div className="movie-card">
            {/* This div holds the movie poster and the favorite button overlay. */}
            <div className="movie-poster">
                {/* The 'img' tag displays the movie poster. We construct the URL using the movie's 'poster_path'. */}
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />

                {/* This overlay div contains the favorite button, making it appear over the poster. */}
                <div className="movie-overlay">
                    {/* The favorite button. Its class changes to "active" if the movie is a favorite. */}
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                        ♥
                    </button>
                </div>
            </div>

            {/* This div contains the movie's title and release year. */}
            <div className="movie-info">
                {/* The movie title. */}
                <h3>{movie.title}</h3>

                {/* The movie's release year, extracted by splitting the full date. */}
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    );
}

// We export the component so it can be used in other files.
export default MovieCard;