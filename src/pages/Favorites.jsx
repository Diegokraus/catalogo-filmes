import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

import "./Favorites.css";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  };

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter((movie) => movie.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="favorites-page">
      <h1>Filmes Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Você ainda não adicionou filmes aos favoritos.</p>
      ) : (
        <div className="favorites-list">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              showLink={true}
              onRemove={removeFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
