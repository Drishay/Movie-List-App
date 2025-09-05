// This file contains functions for interacting with the movie database API.
// It is responsible for making API calls to fetch movie data.

// The API key for authenticating requests. This should ideally be stored securely, not in the code.
const API_KEY = " "; 

// The base URL for all API endpoints.
const BASE_URL = " "; 

// An asynchronous function to fetch a list of popular movies from the API.
export const getPopularMovies = async () => {
    try {
        // Use 'fetch' to make a GET request to the popular movies endpoint.
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);

        // Check if the response was successful. If not, throw an error.
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response body into a JavaScript object.
        const data = await response.json();

        // Return the 'results' array from the data, which contains the movie objects.
        return data.results;
    } catch (error) {
        // Log any errors that occur during the fetch operation.
        console.error("Failed to fetch popular movies:", error);
        // Re-throw the error so the calling function can handle it.
        throw error;
    }
};

// An asynchronous function to search for movies based on a user's query.
export const searchMovies = async (query) => {
    try {
        // Use 'fetch' to make a GET request to the movie search endpoint.
        // We use 'encodeURIComponent' to ensure the search query is correctly formatted for the URL.
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);

        // Check if the response was successful.
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response.
        const data = await response.json();

        // Return the 'results' array from the search data.
        return data.results;
    } catch (error) {
        // Log and re-throw any errors during the search process.
        console.error("Failed to search movies:", error);
        throw error;
    }
};