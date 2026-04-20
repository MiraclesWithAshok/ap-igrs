const MovieCard = ({ image, title }) => {
  return (
    <div className="movie-card">
      <img src={image} alt={title} className="movie-image" />
      <h3 className="movie-title">{title}</h3>
    </div>
  );
};

export default MovieCard;
