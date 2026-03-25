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
      let extraParams = { page };

      if (searchTerm) {
        endpoint = '/search/movie';
        extraParams.query = searchTerm;
      } else if (selectedGenre) {
        endpoint = '/discover/movie';
        extraParams.with_genres = selectedGenre;
      }

      // Clean and simple - the instance handles the key for you!
const { data } = await tmdb.get(endpoint, { params: extraParams });
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchMovies();
}, [searchTerm, selectedGenre, page]);

useEffect(() => {
  if (isLightMode) {
    document.body.classList.add("light-mode");
  } else {
    document.body.classList.remove("light-mode");
  }
}, [isLightMode]);
  
useEffect(() => {
  const fetchMovies = async () => {
    setIsLoading(true);
    try {
      // 1. Decide which endpoint to hit
      const endpoint = searchTerm ? '/search/movie' : '/movie/popular';
      
      // 2. Pass only the extra parameters (Axios merges the API_KEY automatically)
      const { data } = await tmdb.get(endpoint, {
        params: {
          query: searchTerm,
          page: page,
          with_genres: selectedGenre // Added this so your genre filter works too!
        }
      });

      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Keep your Debounce logic exactly as it was
  const delayDebounceFn = setTimeout(() => {
    fetchMovies();
  }, 500);

  return () => clearTimeout(delayDebounceFn);
}, [searchTerm, page, selectedGenre]); // Ensure all dependencies are here  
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