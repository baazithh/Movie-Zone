import React, { useState, useEffect } from "react";
import Movietitle from "./components/Movietitle.jsx";
import MovieModal from "./components/MovieModal.jsx";
import "./index.css";

 const API_KEY = '2d37732996d616f067ad72d943e51c19'; 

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

  
  
useEffect(() => {
  const fetchGenres = async () => {
    try {
      
  const response = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`);
      const data = await response.json();
      if (data.genres) {
        setGenres(data.genres);
      }
    }catch (error) {
      console.error("Genre fetch failed:", error);
    }
    };
   fetchGenres();}, []);

useEffect(() => {
  const fetchMovies = async () => {
    setIsLoading(true);
    let url = "";
    if (searchTerm) { 
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=${page}`;
    } else if (selectedGenre) {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${selectedGenre}&page=${page}`;
    } else {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
    }

    try {
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchMovies(); }, [searchTerm, selectedGenre, page]);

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
  const URL = searchTerm 
        ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=${page}`
        : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;

   try {
        const response = await fetch(URL);
        const data = await response.json();
        setMovies(data.results || []); 
    } catch (error) {
        console.error("Error fetching movies:", error);
    } finally {
        setIsLoading(false); 
      }
    };[searchTerm, page, selectedGenre]

  const delayDebounceFn = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(delayDebounceFn); 
    }, [searchTerm, page]);

  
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