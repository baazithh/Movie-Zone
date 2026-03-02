import React, { useState, useEffect } from "react";

const MovieModal = ({ movie, isLiked, onLike, onClose }) => {
  const [trailerKey, setTrailerKey] = useState(null);
  const [watchLink, setWatchLink] = useState(null); // New state for streaming link
  const API_KEY = '2d37732996d616f067ad72d943e51c19'; 

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const videoRes = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`
        );
        const videoData = await videoRes.json();
        const video = videoData.results?.find(
          (vid) => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser" || vid.type === "Clip")
        );
        setTrailerKey(video ? video.key : null);

        // 2. Fetch Watch Providers (Netflix, Disney+, etc.)
        const providerRes = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}/watch/providers?api_key=${API_KEY}`
        );
        const providerData = await providerRes.json();
        
        // We use the 'link' property which TMDB provides to direct users to local services
        // Looking for US or IN (India) results as a fallback
        const link = providerData.results?.US?.link || providerData.results?.IN?.link || providerData.results?.GB?.link;
        setWatchLink(link);

      } catch (error) {
        console.error("Error fetching movie data:", error);
      }
    };

    if (movie?.id) {
      fetchMovieData();
    }
  }, [movie.id]);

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