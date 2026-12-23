import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);
  const showPoster = movie.Poster && movie.Poster !== 'N/A' && !imgError;

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      {showPoster ? (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="movie-card__img"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="movie-card__poster-placeholder">
          No Poster Available
        </div>
      )}
      <h3 className="movie-card__title">{movie.Title}</h3>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  );
}

export default MovieCard;