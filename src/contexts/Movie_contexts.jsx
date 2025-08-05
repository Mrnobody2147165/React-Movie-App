import { createContext, useContext, useState, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => {
  return useContext(MovieContext);
};

export const MovieProvider = ({ children }) => {
  const [favourite, setFavourite] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favourites"));
    if (stored) setFavourite(stored);
  }, []);
 
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourite));
  }, [favourite]);

  const addFavourite = (movie) => {
    setFavourite((prev) => [...prev, movie]);
  };

  const removeFavourite = (movieId) => {
    setFavourite((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavourite = (movieId) => {
    return favourite.some((movie) => movie.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{ favourite, isFavourite, addFavourite, removeFavourite }}
    >
      {children}
    </MovieContext.Provider>
  );
};
