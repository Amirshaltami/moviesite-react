import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Home({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    const query = searchQuery?.trim() || "batman";

    async function fetchMovies() {
      setLoading(true);
      setError("");
      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error || "No movies found.");
        }
      } catch (err) {
        setError("Failed to fetch movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [searchQuery]);

  const sortedMovies = [...movies].sort((a, b) => {
    const yearA = parseInt(a.Year, 10) || 0;
    const yearB = parseInt(b.Year, 10) || 0;
    if (sortOrder === "OLDEST_TO_NEWEST") return yearA - yearB;
    if (sortOrder === "NEWEST_TO_OLDEST") return yearB - yearA;
    return 0;
  });

  return (
    <div className="movies__container">
      <div className="movies__header">
        <h2 className="movies__title">
          {searchQuery ? `Results for "${searchQuery}"` : "Featured Movies"}
        </h2>
        <select
          className="movies__sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort by Year</option>
          <option value="NEWEST_TO_OLDEST">Newest to Oldest</option>
          <option value="OLDEST_TO_NEWEST">Oldest to Newest</option>
        </select>
      </div>

      {loading ? (
        <div className="movies__list">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="movie-card--skeleton" />
          ))}
        </div>
      ) : error ? (
        <p className="movies__error">{error}</p>
      ) : (
        <div className="movies__list">
          {sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;