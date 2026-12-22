import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import GameSwiper from '../components/GameSwiper';
import GameCard from '../components/GameCard';

const QUICK_GENRES = ['All', 'RPG', 'Action', 'FPS', 'Racing'];

export default function Home({
  games,
  libraryIds,
  bagIds,
  onToggleLibrary,
  onAddToBag,
  onExploreAll,
  onSelectGenre,
}) {
  const featuredGames = games.filter((g) => g.featured);
  const trendingGames = games.slice(0, 4);
  const moreGames = games.slice(4, 8);

  return (
    <div className="section-enter space-y-8">
      {/* CrazyGames-Style Featured Spotlight + 2x2 Mosaic */}
      <GameSwiper
        games={featuredGames}
        libraryIds={libraryIds}
        onToggleLibrary={onToggleLibrary}
        onAddToBag={onAddToBag}
      />

      {/* Quick Genre Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {QUICK_GENRES.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => onSelectGenre(genre)}
            className="rounded-full border border-white/10 bg-panel px-4 py-1.5 text-xs font-bold text-zinc-200 transition hover:border-cgpurple hover:bg-cgpurple hover:text-white"
          >
            {genre === 'All' ? 'All Games' : genre}
          </button>
        ))}
      </div>

      {/* Rail 1: Trending Now */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#FF5E3A]" />
            <h2 className="font-display text-3xl font-bold tracking-wide text-white">
              Trending Now
            </h2>
          </div>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3.5 py-1.5 text-xs font-bold text-cglight transition hover:bg-cgpurple hover:text-white"
          >
            <span>View More</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trendingGames.map((game) => (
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
      </section>

      {/* Rail 2: Top Deals & Picks */}
      {moreGames.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-cglight" />
              <h2 className="font-display text-3xl font-bold tracking-wide text-white">
                Top Picks &amp; Deals
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreAll}
              className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3.5 py-1.5 text-xs font-bold text-cglight transition hover:bg-cgpurple hover:text-white"
            >
              <span>All Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {moreGames.map((game) => (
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
        </section>
      )}
    </div>
  );
}
