import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { searchMovies } from "../api/tmdb";

const SearchResults = () => {
  const { query } = useParams();

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchSearch = async () => {
      try {
        const data = await searchMovies(query);
        setMovies(data.results || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSearch();
  }, [query]);

  return (
    <div
      style={{
        padding: "100px 30px",
        background: "#141414",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>
        Search Results for "{query}"
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill,minmax(200px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{
              textDecoration: "none",
              color: "white",
            }}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{
                width: "100%",
                borderRadius: "10px",
              }}
            />

            <h3>{movie.title}</h3>

            <p>
              {movie.release_date
                ? movie.release_date.substring(0, 4)
                : "N/A"}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;