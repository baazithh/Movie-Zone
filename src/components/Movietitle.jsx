import React from "react";

const Movietitle = ({ Moviename, MovieActor, poster, isLiked, onLike, onOpen }) => {
  const imageUrl = `https://image.tmdb.org/t/p/w500${poster}`;

  return (
    /* We attach onOpen here so clicking the card opens the video modal */
    <div className="movie-card" onClick={onOpen} style={{ cursor: "pointer" }}>
      <img src={imageUrl} alt={Moviename} />
      <h3>{Moviename}</h3>
      <div className="movie-info">
        <span>★ {MovieActor}</span>
        <button 
          className="like-button" 
          onClick={(e) => {
            // e.stopPropagation prevents the modal from opening 
            // when you ONLY want to click the Like button.
            e.stopPropagation(); 
            onLike();
          }}
          style={{ color: isLiked ? 'pink' : 'white' }}
    >
      {isLiked ? "❤️ LIKED" : "🤍 LIKE"}
        </button>
      </div>
    </div>
  );
};

export default Movietitle;