import React, { useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { useState } from "react";
import { searchMovies, getPupularMovies } from "../services/api";
import "./Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchMovies = async () => {
      try {
        const popularMovies = await getPupularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.log("Failed to fetch popular movies:", error);
        setError("Failed to fetch movies");
        console.error("Failed to fetch movies:", error);
      }
      finally {
        setLoading(false);
      }
    }

    fetchMovies();

  },[]);

  //const movies = getPupularMovies(); // Assuming this returns a list of popular movies
//   const movies = [
//     { id: 1, title: "Inception", year: 2010 },
//     { id: 2, title: "John Wick", year: 2020 },
//     { id: 3, title: "Terminatoe", year: 2016 },
//     { id: 4, title: "Matrix", year: 2010 },
//   ];

  const onSearchSubmit = (event) => {
    event.preventDefault();
    alert(`Searching for: ${searchQuery}`);
    if(setSearchQuery === "") {
      alert("Please enter a search query");
      return;
    }
    setSearchQuery(event.target.value);
  };

  return (
    <div className="home">
      <h1>Welcome to the Movie App</h1>
      <p>Explore the latest movies and find your favorites!</p>

      <form className="search-form" onSubmit={onSearchSubmit}>
        <input
          type="text"
          placeholder="Search for a movie..."
          className="serach-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="movie-grid">
        {movies.map((movie) => 
        
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
