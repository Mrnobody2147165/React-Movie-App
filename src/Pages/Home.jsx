import { useEffect, useState , useRef } from "react";
import MovieCard from "../components/Moviecard.jsx";
import style from "../components/Movie.module.css";
import { Link } from "react-router-dom";
import { getPopularMovies, searchMovies } from "../api_key.js";

function Home() {
  let [movie, setMovie] = useState([]);
  let [query, setQuery] = useState("");

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovie(popularMovies);
      } catch (error) {
        console.error("Failed to load popular movies:", error);
      }
    };
    loadPopularMovies();
  }, []);

  const handleBtnClick = async (e) => {
    e.preventDefault();
    try {
      const searchResults = await searchMovies(query);
      setMovie(Array.isArray(searchResults) ? searchResults : []);
    } catch (error) {
      setMovie([]);
      console.error("Search failed:", error);
    }
  };

  return (
    <>
      <div className={style.header_wrapper}>
        <a href="/" className={style.logo}>
          Movie App
        </a>
        <div className={style.search}>
          <form onSubmit={handleBtnClick}>
            <input
              type="text"
              placeholder="Search"
              className={style.input}
              onChange={(e) => setQuery(e.target.value)}
            />
            <input type="submit" className={style.submit} value="Search" />
          </form>
        </div>
        <div className={style.btn}>
          <Link to="/">Home</Link>
          <Link to="/favourites">favourites</Link>
        </div>
      </div>
      <div className={style.container}>
        {movie && movie.length > 0 ? (
          movie.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </>
  );
}

export default Home;
