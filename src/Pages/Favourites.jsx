import "./favourite.css";
import {useMovieContext } from "../contexts/Movie_contexts";
import MovieCard from "../components/Moviecard";

function Favourite() {
  const { favourite } = useMovieContext();

  if (favourite) {
    return (
      <>
        <h1>Your Favourite Movies:</h1>
        <div className='container'>
          {favourite.length > 0 ? (
            favourite.map((movie) => <MovieCard key={movie.id} movie={movie} />)
          ) : (
            <p className="error">No movies found.</p>
          )}
        </div>
      </>
    );
  }
  return (
    <div>
      <h1>There are no Favourites right now !</h1>
    </div>
  );
}

export default Favourite;
