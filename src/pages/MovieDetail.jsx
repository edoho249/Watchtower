import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails, getMovieVideos } from "../api/tmdb";

const MovieDetail = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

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
        console.error(error);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h2 style={{ color: "white" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        padding: "40px",
        background: "#111",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        style={{
          width: "100%",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      />

      <h1>{movie.title}</h1>

      <p>
        ⭐ {movie.vote_average?.toFixed(1)} / 10
      </p>

      <p>
        <strong>Release Date:</strong>{" "}
        {movie.release_date}
      </p>

      <p>{movie.overview}</p>

      {trailer && (
        <>
          <h2>Trailer</h2>

          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Trailer"
            allowFullScreen
            style={{
              border: "none",
              borderRadius: "15px",
            }}
          />
        </>
      )}
    </div>
  );
};

export default MovieDetail;