import { useMovieContext } from "../contexts/Movie_contexts.jsx";
import style from "./Movie.module.css";

function MovieCard({ movie }) {
  const { isFavourite, addFavourite, removeFavourite } = useMovieContext();

  const handleFavClick = () => {
    if (isFavourite(movie.id)) {
      removeFavourite(movie.id);
    } else {
      addFavourite(movie);
    }
  };

  return (
    <div className={style.card}>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className={style.img}
      />
      <div className={style.btn_wrapper}>
        <h2 className={style.title}>{movie.title}</h2>
        <button className={style.like_btn} onClick={handleFavClick}>
          <i
            className={`fa fa-heart ${isFavourite(movie.id) ? style.active : ""}`}
            aria-hidden="true"
          ></i>
        </button>
      </div>
      <p className={style.description}>{movie.overview}</p>
      <span className={style.year}>
        {movie.release_date?.split("-")[0]}
      </span>
    </div>
  );
}

export default MovieCard;
