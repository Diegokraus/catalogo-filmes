import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./MovieCard.css";

const imageUrl = import.meta.env.VITE_IMG;

const MovieCard = ({ movie, showLink = true, onRemove }) => {
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <div className="movie-card">
      <img src={imageUrl + movie.poster_path} alt={movie.title} />
      <div className="movie-info">
        <h2>{movie.title}</h2>
        <div className="movie-meta">
          <span className="rating">
            <FaStar /> {movie.vote_average.toFixed(1)}
          </span>
          <span className="year">{releaseYear}</span>
        </div>
        {showLink && (
          <Link to={`/movie/${movie.id}`} className="details-btn">
            Detalhes
          </Link>
        )}

        {onRemove && (
          <button onClick={() => onRemove(movie.id)} className="remove-btn">
            Remover dos Favoritos
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
