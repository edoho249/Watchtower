import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Movies.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const genres = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 27, name: "Horror" },
  { id: 18, name: "Drama" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
];

const Movies = () => {
  const [selectedGenre, setSelectedGenre] = useState(28);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?with_genres=${selectedGenre}&api_key=${API_KEY}`
      );

      const data = await response.json();
      setMovies(data.results || []);
    };

    fetchMovies();
  }, [selectedGenre]);

  return (
    <div className="movies-page">
      <h1>Browse Movies</h1>

      <div className="genre-buttons">
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => setSelectedGenre(genre.id)}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="movie-card"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Movies;