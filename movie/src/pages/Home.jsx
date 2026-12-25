import { useEffect, useState } from "react";

import MovieRow from "../components/MovieRow";
import Top from "../lang/Top";
import { API_BASE } from "../config";

const API_URL = `${API_BASE}/api/movies/`;

const ROWS = [
  { key: "kannada", title: "Kannada Movies", badge: "ಕನ್ನಡ", link: "/kannada", badgeClass: "bg-amber-900/60 text-amber-300 border-amber-700/30" },
  { key: "hindi", title: "Hindi Movies", badge: "हिंदी", link: "/hindi", badgeClass: "bg-blue-900/40 text-blue-300 border-blue-700/25" },
  { key: "english", title: "English Movies", badge: "EN", link: "/english", badgeClass: "bg-emerald-900/40 text-emerald-300 border-emerald-700/25" },
];

function groupByLanguage(movies) {
  return {
    kannada: movies.filter((m) => m.language === "Kannada"),
    hindi: movies.filter((m) => m.language === "Hindi"),
    english: movies.filter((m) => m.language === "English"),
  };
}

function SkeletonSection() {
  return (
    <div className="px-6 py-8 animate-pulse">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-5 w-16 bg-white/5 rounded" />
        <div className="h-7 w-44 bg-white/5 rounded" />
      </div>

      <div className="flex gap-4 overflow-x-auto">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-36 h-52 bg-white/5 rounded-2xl flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

function ErrorBanner({ message, onRetry }) {
  return (
    <div className="mx-6 mt-4 flex items-center justify-between gap-3 bg-red-950/40 border border-red-500/20 rounded-xl px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
        <p className="text-sm text-red-400">{message}</p>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="text-xs text-red-400/70 hover:text-red-300 border border-red-500/20 rounded-lg px-3 py-1.5 transition flex-shrink-0"
      >
        Retry
      </button>
    </div>
  );
}

function Divider() {
  return <div className="mx-6 border-t border-white/[0.04]" />;
}

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [attempt, setAttempt] = useState(0);
  const [topIndex] = useState(() => Math.random());

  useEffect(() => {
    let active = true;
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => active && setMovies(data))
      .catch((err) => active && setError(err.message || "Failed to load movies."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  };

  const grouped = groupByLanguage(movies);

  // One random trailer, picked once per visit
  const trailerMovies = movies.filter((movie) => movie.trailer);
  const topMovie = trailerMovies[Math.floor(topIndex * trailerMovies.length)] || null;

  return (
    <div className="w-full min-h-screen bg-[#090909] overflow-x-hidden">
      <Top movie={topMovie} />

      <MovieRow
        title="Today Movies"
        badge="New"
        badgeClass="bg-red-900/40 text-red-300 border-red-700/25"
        link="/today"
        data={movies}
        emptyText="No selections for today yet"
      />

      <Divider />

      {error && (
        <ErrorBanner
          message={error}
          onRetry={retry}
        />
      )}

      {loading && (
        <>
          <SkeletonSection />
          <Divider />
          <SkeletonSection />
          <Divider />
          <SkeletonSection />
        </>
      )}

      {!loading && !error && (
        <>
          {ROWS.map(({ key, ...row }) => (
            <div key={key}>
              <MovieRow {...row} data={grouped[key]} emptyText={`No ${row.title} available yet`} />
              <Divider />
            </div>
          ))}
        </>
      )}
    </div>
  );
}