import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Nav({ onSearch }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery) return;

    if (onSearch) {
      onSearch(cleanQuery);
    }
    navigate('/');
  }

  return (
    <nav className="nav">
      <Link
        to="/"
        className="logo"
        onClick={() => {
          setQuery('');
          if (onSearch) onSearch('');
        }}
      >
        <span className="logo__img" role="img" aria-label="Movie Search Logo">
          🎬
        </span>
        <h1 className="logo__title">
          Movie <span>Search</span>
        </h1>
      </Link>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            type="text"
            className="search-form__input"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            required
          />
          <button type="submit" className="search-form__button">
            🔍
          </button>
        </div>
      </form>
    </nav>
  );
}

export default Nav;