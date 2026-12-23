import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError("");
      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Movie details not found.");
        }
      } catch (err) {
        setError("Failed to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="movie-details__container">
        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            <div className="movie-details__poster--skeleton" />
            <div className="movie-details__info--skeleton">
              <div className="movie-details__title--skeleton" />
              <div className="movie-details__info-line--skeleton" />
              <div className="movie-details__info-line--skeleton" />
              <div className="movie-details__info-line--skeleton" />
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            <div className="movie-details__detail--skeleton">
              <div className="movie-details__detail-title--skeleton" />
              <div className="movie-details__detail-text--skeleton" />
              <div className="movie-details__detail-text--skeleton" />
            </div>
            <div className="movie-details__detail--skeleton">
              <div className="movie-details__detail-title--skeleton" />
              <div className="movie-details__detail-text--skeleton" />
            </div>
            <div className="movie-details__detail--skeleton">
              <div className="movie-details__detail-title--skeleton" />
              <div className="movie-details__detail-text--skeleton" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-details__container">
        <div className="movie-details__back">
          <a
            href="#back"
            onClick={(e) => {
              e.preventDefault();
              navigate(-1);
            }}
            className="movie-details__back-link"
          >
            &larr; Back to search
          </a>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  if (!movie) return null;

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <a
          href="#back"
          onClick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
          className="movie-details__back-link"
        >
          &larr; Back to search
        </a>
      </div>

      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          {movie.Poster !== "N/A" ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="movie-details__poster"
            />
          ) : (
            <div className="movie-details__poster-placeholder">
              No Poster Available
            </div>
          )}

          <div className="movie-details__info">
            <h1 className="movie-details__title">{movie.Title}</h1>
            <p className="movie-details__year">
              <strong>Year:</strong> {movie.Year}
            </p>
            <p className="movie-details__rating">
              <strong>IMDb Rating:</strong> {movie.imdbRating} / 10
            </p>
            <p className="movie-details__released">
              <strong>Released:</strong> {movie.Released}
            </p>
          </div>
        </div>

        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail">
            <h3>Plot</h3>
            <p>{movie.Plot}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Genre</h3>
            <p>{movie.Genre}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Director</h3>
            <p>{movie.Director}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Cast</h3>
            <p>{movie.Actors}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;