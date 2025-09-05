// This component renders a navigation bar for the movie application.
import { Link } from "react-router-dom";
import "../css/Navbar.css";

// The NavBar function component.
function NavBar() {
    return (
        // The main navigation element with a class for styling.
        <nav className="navbar">
            {/* The brand or title section of the navbar. */}
            <div className="navbar-brand">
                {/* A 'Link' component from 'react-router-dom' to navigate to the homepage ("/") without a full page reload. */}
                <Link to="/">Movie App</Link>
            </div>
            
            {/* This div contains the main navigation links. */}
            <div className="navbar-links">
                {/* A link to the homepage with a class for styling. */}
                <Link to="/" className="nav-links">Home</Link>
                
                {/* A link to the favorites page with a class for styling. */}
                <Link to="/favorites" className="nav-links">Favorites</Link>
            </div>
        </nav>
    );
}

// Export the component to be used in other parts of the application.
export default NavBar;