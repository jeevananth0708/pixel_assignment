import React, {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import "../App.css";

function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] =
    useState(null);

  useEffect(() => {
    async function fetchMovie() {
      const response = await fetch(
        `/api/movies/${id}`
      );

      const result = await response.json();

      setMovie(result.data);
    }

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <div className="details-card">
        <h1>{movie.title}</h1>

        <p>
          <strong>Tagline:</strong>{" "}
          {movie.tagline}
        </p>

        <p>
          <strong>Overview:</strong>{" "}
          {movie.overview}
        </p>

        <p>
          <strong>Rating:</strong>{" "}
          {movie.vote_average}/10
        </p>

        <p>
          <strong>Release Date:</strong>{" "}
          {new Date(
            movie.release_date
          ).toLocaleDateString()}
        </p>

        <p>
          <strong>Runtime:</strong>{" "}
          {movie.runtime} minutes
        </p>

        <Link to="/" className="back-btn">
          ← Back to Movies
        </Link>
      </div>
    </div>
  );
}

export default MovieDetail;