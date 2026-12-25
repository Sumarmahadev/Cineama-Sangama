import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { API_BASE } from "../config";

// Page opened by the "See all" buttons. No language means all movies.
export default function MovieList({ title, language }) {
  const [movies, setMovies] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const query = language ? `?language=${language}` : "";
    fetch(`${API_BASE}/api/movies/${query}`)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => active && setMovies(data))
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, [language]);

  return (
    <div className="min-h-screen bg-[#090909] px-6 py-10">
      <Link to="/home" className="text-xs text-white/40 hover:text-white">← Back</Link>
      <h1 className="font-['Bebas_Neue'] text-4xl tracking-widest text-white my-6">{title}</h1>

      {error && <p className="text-sm text-red-400">Couldn't load movies.</p>}
      {!error && !movies && <p className="text-sm text-white/40">Loading movies...</p>}
      {movies?.length === 0 && <p className="text-sm text-white/40">No movies available.</p>}

      <div className="flex flex-wrap gap-5">
        {movies?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}