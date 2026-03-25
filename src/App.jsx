import React, { useState, useEffect } from "react";
import Movietitle from "./components/Movietitle.jsx";
import MovieModal from "./components/MovieModal.jsx";
import "./index.css";
import axios from 'axios';

const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'en-US',
  },
});


const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [isLoading, setIsLoading] = useState(false); 
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [likedMovies, setLikedMovies] = useState({});
  const [isLightMode, setIsLightMode] = useState(false);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);

const darkBg = "/background-new.jpg";
const lightBg = "/src/assets/background-inverse.png";

  
  // Fetch Genres
useEffect(() => {
  const fetchGenres = async () => {
    try {
      const { data } = await tmdb.get('/genre/movie/list'); // No API_KEY needed here!
      if (data.genres) setGenres(data.genres);
    } catch (error) {
      console.error("Genre fetch failed:", error);
    }
  };
  fetchGenres();
}, []);

// Fetch Movies
useEffect(() => {
  const fetchMovies = async () => {
    setIsLoading(true);
    try {
      let endpoint = '/movie/popular';
      let params = { page: page };

      // 1. Priority: Search takes first place
      if (searchTerm) {
        endpoint = '/search/movie';
        params.query = searchTerm;
      } 
      // 2. Second Priority: If not searching, check for Genre
      else if (selectedGenre) {
        endpoint = '/discover/movie';
        params.with_genres = selectedGenre;
      }

      // 3. Make the call using your Axios instance
      const { data } = await tmdb.get(endpoint, { params });
      
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Wrap it in your debounce logic for smooth searching
  const delayDebounceFn = setTimeout(() => {
    fetchMovies();
  }, 500);

  return () => clearTimeout(delayDebounceFn);

  // 5. Watch all the triggers!
}, [searchTerm, selectedGenre, page]); // Ensure all dependencies are here  
useEffect(() => {
    if (selectedMovie) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedMovie]);
  const toggleLike = (id) => {
    setLikedMovies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    };

    return (

  <div 
    className="app-container" 
    style={{
      backgroundImage: isLightMode 
        ? `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${lightBg})`
        : `linear-gradient(rgba(3, 0, 20, 0.8), rgba(3, 0, 20, 0.8)), url(${darkBg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      transition: 'background 0.5s ease' 
    }}
  >
    <header>
      <nav className="navbar">
        <div className="logo">
          <img 
            src={isLightMode ? "/vite.png" : "/vite.png"} 
            alt="Logo" 
            className="logo-img" 
          />
        </div>
        
        <button 
          className="theme-toggle" 
          onClick={() => setIsLightMode(!isLightMode)}
        >
          {isLightMode ? "LIGHT MODE" : "DARK MODE"}
        </button>
      </nav>
      
      <h1 className="header">MOVIE ZONE</h1>
      
    <div className="search-container">
      <input 
        type="text" 
        placeholder="Search..." 
        value={searchTerm}
        onChange={(e) => {setSearchTerm(e.target.value); setPage(1);}} 
        className="search-input"
      />
    </div>
    <div className="genre-container">
  {genres.map((genre) => (
    <button
      key={genre.id}
      className={`genre-chip ${selectedGenre === genre.id ? "active" : ""}`}
      onClick={() => setSelectedGenre(genre.id === selectedGenre ? null : genre.id)}
    >
      {genre.name}
    </button>
  ))}
</div>
  </header>
     {isLoading ? (
  <div className="spinner-container">
    <div className="loading-spinner"></div>
  </div>
): (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <Movietitle 
                key={movie.id} 
                Moviename={movie.title} 
                MovieActor={movie.vote_average} 
                poster={movie.poster_path}
                isLiked={!!likedMovies[movie.id]} 
                onLike={() => toggleLike(movie.id)}
                onOpen={() => setSelectedMovie(movie)}
              />
            ))}
          </div>

          <div className="pagination">
            <button 
              className="page-btn" 
              onClick={() => setPage(p => Math.max(1, p - 1))} 
              disabled={page === 1}
            >
              Previous
            </button>
            <span className="page-number">Page {page}</span>
            <button 
              className="page-btn" 
              onClick={() => setPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}

      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          isLiked={!!likedMovies[selectedMovie.id]} 
          onLike={() => toggleLike(selectedMovie.id)}
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div> 
  );     
};       

export default App;