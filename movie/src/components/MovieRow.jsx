import { useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";
import { ScrollButton } from "./ScrollButton";
import { useDragScroll } from "../Hooks/useDragScroll";

export default function MovieRow({ title, badge, badgeClass, link, data = [], emptyText }) {
  const navigate = useNavigate();
  const scrollRef = useDragScroll();

  const scroll = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="px-6 py-8">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className={`text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded border ${badgeClass}`}>
            {badge}
          </span>
          <span className="font-['Bebas_Neue'] text-3xl tracking-widest text-white">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ScrollButton direction="left" onClick={() => scroll("left")} />
          <ScrollButton direction="right" onClick={() => scroll("right")} />
          <button
            type="button"
            onClick={() => navigate(link)}
            className="text-xs text-white/30 hover:text-white/60 transition ml-1"
          >
            See all →
          </button>
        </div>
      </div>

      {data.length > 0 ? (
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto cursor-grab pb-3 [scrollbar-width:thin]">
          {data.map((movie) => (
            <div key={movie.id} className="flex-shrink-0">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-white/10 rounded-2xl py-14 text-white/25">
          <span className="text-4xl opacity-30">🎬</span>
          <p className="text-sm">{emptyText}</p>
        </div>
      )}
    </section>
  );
}