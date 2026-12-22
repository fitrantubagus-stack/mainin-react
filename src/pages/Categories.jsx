import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import GameCard from '../components/GameCard';
import { getFinalPrice } from '../utils/format';

const GENRES = ['All', 'RPG', 'Action', 'FPS', 'Racing'];

export default function Categories({
  games,
  searchQuery,
  onSearchChange,
  libraryIds,
  bagIds,
  onToggleLibrary,
  onAddToBag,
}) {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((g) => {
      const matchGenre = selectedGenre === 'All' || g.category === selectedGenre;
      const matchSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q);
      return matchGenre && matchSearch;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
    } else if (sortBy === 'discount-desc') {
      sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [games, selectedGenre, searchQuery, sortBy]);

  return (
    <div className="section-enter space-y-6">
      {/* Filter Pills + Search + Sort */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-panel p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter genre game">
          {GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-cyanpop text-obsidian'
                    : 'bg-elevated text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari judul atau genre..."
              className="w-full rounded-xl border border-white/10 bg-obsidian py-2 pl-10 pr-3 text-xs text-white placeholder-zinc-400 focus:border-cyanpop focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-obsidian px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan game"
              className="bg-transparent text-xs font-semibold text-zinc-200 focus:outline-none"
            >
              <option value="featured" className="bg-obsidian">Featured</option>
              <option value="discount-desc" className="bg-obsidian">Biggest Discount</option>
              <option value="price-asc" className="bg-obsidian">Lowest Price</option>
              <option value="rating-desc" className="bg-obsidian">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              inLibrary={libraryIds.includes(game.id)}
              inBag={bagIds.includes(game.id)}
              onToggleLibrary={onToggleLibrary}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 bg-panel px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold text-white">No Games Found</p>
          <p className="mt-1 text-sm text-zinc-400">
            Coba kata kunci lain atau kembalikan filter genre ke All.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedGenre('All');
              onSearchChange('');
            }}
            className="mt-5 rounded-xl bg-cyanpop px-5 py-2.5 text-xs font-bold text-obsidian transition hover:bg-white"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
