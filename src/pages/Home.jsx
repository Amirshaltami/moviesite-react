import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Home({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const apiKey = process.env.REACT_APP_OMDB_API_KEY;

  useEffect(() => {
    const query = (searchQuery || "").trim() || "Batman";

    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}&type=movie`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error || "No movies found.");
        }
      } catch (err) {
        setError("Something went wrong fetching movies.");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [searchQuery, apiKey]);

  const sortedMovies = [...movies].sort((a, b) => {
    if (sortOrder === "newest") return parseInt(b.Year) - parseInt(a.Year);
    if (sortOrder === "oldest") return parseInt(a.Year) - parseInt(b.Year);
    if (sortOrder === "az") return a.Title.localeCompare(b.Title);
    return 0;
  });

  return (
    <section className="home">
      <div className="controls">
        <h2>
          {searchQuery ? `Results for "${searchQuery}"` : "Featured Movies"}
        </h2>

        <div>
          <label htmlFor="sortSelect">Sort by:</label>
          <select
            id="sortSelect"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="newest">Year: Newest First</option>
            <option value="oldest">Year: Oldest First</option>
            <option value="az">Title: A–Z</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="movies-grid">
          {new Array(8).fill(0).map((_, index) => (
            <div className="movie-card--skeleton" key={index}>
              <div className="movie-card__img--skeleton"></div>
              <div className="movie-card__title--skeleton"></div>
              <div className="movie-card__year--skeleton"></div>
            </div>
          ))}
        </div>
      )}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="movies-grid">
          {sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;