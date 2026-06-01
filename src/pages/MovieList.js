import React, {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import "../App.css";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(
        "/api/movies"
      );

      const result = await response.json();

      setMovies(result.data);
    }

    fetchMovies();
  }, []);

  return (
    <div className="container">
      <h1 className="title">
        Movies List
      </h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="movie-card"
          >
            <h2>{movie.title}</h2>

            <p>{movie.tagline}</p>

            <p>
              Rating:{" "}
              {movie.vote_average}/10
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieList;