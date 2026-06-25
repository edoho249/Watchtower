import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getMovieDetails,
  getMovieVideos,
} from "../api/tmdb";
import "../styles/MovieDetail.css";

const MovieDetail = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const movieData = await getMovieDetails(id);
        setMovie(movieData);

        const videoData = await getMovieVideos(id);

        const officialTrailer = videoData.results?.find(
          (video) =>
            video.type === "Trailer" &&
            video.site === "YouTube"
        );

        setTrailer(officialTrailer);
      } catch (error) {
        console.error("Movie fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Movie...</h2>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="loading">
        <h2>Movie Not Found</h2>
      </div>
    );
  }

  return (
    <div className="movie-detail-page">

      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <div
        className="movie-backdrop"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="backdrop-overlay">
          <div className="movie-detail-content">

            <img
              className="movie-poster"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <div className="movie-info">
              <h1>{movie.title}</h1>

              <p>
                ⭐ {movie.vote_average?.toFixed(1)} / 10
              </p>

              <p>
                <strong>Release Date:</strong>{" "}
                {movie.release_date}
              </p>

              <p>
                <strong>Runtime:</strong>{" "}
                {movie.runtime} mins
              </p>

              <p>
                <strong>Genres:</strong>{" "}
                {movie.genres?.map((g) => g.name).join(", ")}
              </p>

              <p className="overview">
                {movie.overview}
              </p>
            </div>

          </div>
        </div>
      </div>

      {trailer && (
        <div className="trailer-section">
          <h2>Official Trailer</h2>

          <iframe
            width="100%"
            height="600"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Movie Trailer"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};

export default MovieDetail;