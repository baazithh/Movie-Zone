import axios from 'axios';


const Movietitle = ({ Moviename, MovieActor, poster, isLiked, onLike, onOpen }) => {
  // Fallback to a placeholder if poster is missing
  const imageUrl = poster 
    ? `https://image.tmdb.org/t/p/w500${poster}` 
    : "https://via.placeholder.com/500x750?text=No+Poster+Available";

  return (
    <div className="movie-card" onClick={onOpen} style={{ cursor: "pointer" }}>
      <img src={imageUrl} alt={Moviename} loading="lazy" />
      <h3>{Moviename}</h3>
      <div className="movie-info">
        {/* Note: TMDB 'vote_average' is usually what goes here, 
            make sure MovieActor is passing the right data! */}
        <span>★ {MovieActor}</span>
        <button 
          className="like-button" 
          onClick={(e) => {
            e.stopPropagation(); 
            onLike();
          }}
          style={{ color: isLiked ? '#ff4d4d' : 'white' }}
        >
          {isLiked ? "❤️ LIKED" : "🤍 LIKE"}
        </button>
      </div>
    </div>
  );
};
export default Movietitle;