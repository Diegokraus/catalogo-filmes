import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";

import "./Movie.css";

const moviesURL = import.meta.env.VITE_API;
const apikey = import.meta.env.VITE_API_KEY;

const Movie = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [director, setDirector] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);

  const getMovie = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setMovie(data);
  };

  const getMovieCredits = async (movieId) => {
    const creditsUrl = `${moviesURL}${movieId}/credits?api_key=${apikey}`;
    const res = await fetch(creditsUrl);
    const data = await res.json();
    setCast(data.cast);
    const director = data.crew.find((member) => member.job === "Director");
    return director ? director.name : "Diretor não disponível";
  };

  const loadFavorites = () => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  };

  const toggleFavorite = () => {
    if (isFavorite) {
      const updatedFavorites = favorites.filter((fav) => fav.id !== movie.id);
      setFavorites(updatedFavorites);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    } else {
      const updatedFavorites = [...favorites, movie];
      setFavorites(updatedFavorites);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    }
    setIsFavorite(!isFavorite);
  };

  useEffect(() => {
    const movieUrl = `${moviesURL}${id}?api_key=${apikey}&language=pt-BR`;
    getMovie(movieUrl);
    getMovieCredits(id).then((directorName) => setDirector(directorName));
    loadFavorites();
  }, [id]);

  useEffect(() => {
    if (movie) {
      const favorite = favorites.some((fav) => fav.id === movie.id);
      setIsFavorite(favorite);
    }
  }, [movie, favorites]);

  return (
    <div className="movie-page">
      {movie && (
        <>
          <MovieCard movie={movie} showLink={false} />
          <div className="movie-title-container">
            <h1 className="movie-title">{movie.title}</h1>
            <button className="favorite-button" onClick={toggleFavorite}>
              {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
            </button>
          </div>
          <p className="tagline">{movie.tagline}</p>
          <div className="info">
            <h3>Duração:</h3>
            <p>{movie.runtime} minutos</p>
          </div>
          <div className="info">
            <h3>Data de Lançamento:</h3>
            <p>{new Date(movie.release_date).toLocaleDateString("pt-BR")}</p>
          </div>
          <div className="info">
            <h3>Gêneros:</h3>
            <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
          </div>
          <div className="info">
            <h3>Produção:</h3>
            <p>
              {movie.production_companies
                .map((company) => company.name)
                .join(", ")}
            </p>
          </div>
          <div className="info">
            <h3>Avaliação:</h3>
            <p>
              {movie.vote_average.toFixed(1)} / 10 ({movie.vote_count} votos)
            </p>
          </div>
          <div className="info description">
            <h3>Sinopse:</h3>
            <p>{movie.overview}</p>
          </div>
          <div className="info">
            <h3>Elenco:</h3>
            <p>
              {cast.length > 0
                ? cast.map((actor) => actor.name).join(", ")
                : "Elenco não disponível."}
            </p>
          </div>
          <div className="info">
            <h3>Diretor:</h3>
            <p>{director}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Movie;
