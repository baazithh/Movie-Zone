import React, { useState, useEffect } from "react";
import axios from 'axios';
import tmdb from "../api/tmdb";


const MovieModal = ({ movie, isLiked, onLike, onClose }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [watchLink, setWatchLink] = useState(null); // New state for streaming link
   

useEffect(() => {
  const fetchMovieData = async () => {
    try {
      // 1. Parallel requests using your custom instance 'tmdb'
      const [videoRes, providerRes] = await Promise.all([
        tmdb.get(`/movie/${movie.id}/videos`),
        tmdb.get(`/movie/${movie.id}/watch/providers`)
      ]);

      // 2. Extract and Handle Videos (YouTube logic)
      const videoResults = videoRes.data.results || [];
      const video = videoResults.find(
        (vid) => vid.site === "YouTube" && ["Trailer", "Teaser", "Clip"].includes(vid.type)
      );
      setTrailerKey(video ? video.key : null);

      // 3. Handle Providers (Prioritizing India/IN, then falling back to US)
      const providerResults = providerRes.data.results || {};
      const link = providerResults.IN?.link || providerResults.US?.link;
      setWatchLink(link);

    } catch (error) {
      // Axios instance automatically throws for 401, 404, etc.
      console.error("Error fetching movie data:", error.message);
    }
  };

  if (movie?.id) {
    fetchMovieData();
  }
}, [movie?.id]); // Only re-run if the movie ID changes

  

  const handleWatchClick = () => {
    if (watchLink) {
      window.open(watchLink, "_blank");
    } else {
      alert("Streaming information not available for this region.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content video-layout" onClick={(e) => e.stopPropagation()}>
        
        <div className="video-wrapper">
          {trailerKey ? (
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&controls=1`}
              title="Movie Zone"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="no-trailer-fallback">
              <img 
                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
                alt={movie.title} 
                className="fallback-image"
              />
              <div className="fallback-overlay">
                <p>Trailer coming soon</p>
              </div>
            </div>
          )}
          <button className="video-close-x" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-info-box">
          <div className="modal-header-row">
            <h2>{movie.title}</h2>
            <p className="modal-text">{movie.overview}</p>
            
            <div className="modal-actions" style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
             
              <button 
                className="watch-button" 
                onClick={handleWatchClick}
              >
                ▶ WATCH NOW
              </button>

              <button 
                className="like-button" 
                onClick={onLike}
                style={{ color: isLiked ? '#ff4b6b' : 'white' }}
              >
                {isLiked ? "❤️ LIKED" : "🤍 LIKE"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;