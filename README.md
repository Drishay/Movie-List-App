# 🎬 Movie App

A simple single-page application built with **React** that lets you search for movies, browse popular titles, and manage your personal list of favorites.  
All movie data is fetched from [The Movie Database (TMDb)](https://www.themoviedb.org/) API.

---

## ✨ Features

- **Home Page**: Displays a list of popular movies by default.
- **Movie Search**: Search for any movie by title.
- **Favorites**: Add or remove movies from your favorites list. Favorites are saved in your browser’s **localStorage** so they persist across visits.
- **Responsive Design**: Optimized for all screen sizes, from mobile phones to desktops.

---

## 🛠️ Technologies Used

- [React](https://reactjs.org/) – Core library for building the UI  
- [React Router](https://reactrouter.com/) – For seamless navigation between pages  
- **React Context API** – Global state management for the favorites list  
- **React Hooks** – `useState` and `useEffect` for state management and API calls  
- [TMDb API](https://developers.themoviedb.org/3) – Source of all movie information  

---

## 🚀 Getting Started

### ✅ Prerequisites
- You’ll need a valid **TMDb API key**.  
  👉 [Sign up here](https://www.themoviedb.org/signup) to get one for free.

### 🔧 Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/movie-app.git
   cd movie-app
2. Install dependencies:
    npm install
3. Configure your API key:
    Open src/services/api.js
    Replace the placeholder values for API_KEY and BASE_URL with your TMDb credentials.

4. Start the development server:
    npm run dev

---

made with react♥