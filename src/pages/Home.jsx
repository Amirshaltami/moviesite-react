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
    if (sortOrder === "A_TO_Z") return a.Title.localeCompare(b.Title);
    if (sortOrder === "Z_TO_A") return b.Title.localeCompare(a.Title);

    const yearA = parseInt(a.Year, 10) || 0;
    const yearB = parseInt(b.Year, 10) || 0;
    if (sortOrder === "NEWEST_TO_OLDEST") return yearB - yearA;
    if (sortOrder === "OLDEST_TO_NEWEST") return yearA - yearB;

    return 0;
  });

  return (
    <>
      <div className="controls">
        <h2>
          {searchQuery ? `Results for "${searchQuery}"` : "Featured Movies"}
        </h2>
        <select
          id="sortSelect"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Default</option>
          <option value="A_TO_Z">A - Z</option>
          <option value="Z_TO_A">Z - A</option>
          <option value="NEWEST_TO_OLDEST">Newest to Oldest</option>
          <option value="OLDEST_TO_NEWEST">Oldest to Newest</option>
        </select>
      </div>

      {loading ? (
        <div className="movies-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="movie-card--skeleton">
              <div className="movie-card__img--skeleton" />
              <div className="movie-card__title--skeleton" />
              <div className="movie-card__year--skeleton" />
            </div>
          ))}
        </div>
      ) : error ? (
        <p style={{ maxWidth: "1200px", margin: "0 auto" }}>{error}</p>
      ) : (
        <div className="movies-grid">
          {sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </>
  );
}

export default Home;