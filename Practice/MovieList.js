import { useState } from "react";
import MovieCard from "./MovieCard";
import "./movie.css";

const MovieList = () => {
  const [search, setSearch] = useState("");

  const movies = [
    { image: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SL1500_.jpg", title: "Inception" },
    { image: "https://m.media-amazon.com/images/I/61OUGpUfAyL._AC_SL1500_.jpg", title: "Interstellar" },
    { image: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg", title: "The Dark Knight" },
    { image: "https://m.media-amazon.com/images/I/91a7b9pK+aL._AC_SL1500_.jpg", title: "Tenet" },
  ];

  // Filter movies based on search text
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="movie-list-screen">
      {/* 🔍 Search bar */}
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {/* 🎬 Movie cards */}
      <div className="movie-list">
        {filteredMovies.map((movie, index) => (
          <MovieCard key={index} image={movie.image} title={movie.title} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
