import { ArrowRight } from 'lucide-react';
import GameSwiper from '../components/GameSwiper';
import GameCard from '../components/GameCard';

export default function Home({
  games,
  libraryIds,
  bagIds,
  onToggleLibrary,
  onAddToBag,
  onExploreAll,
}) {
  const featuredGames = games.filter((g) => g.featured);
  const promoGames = games.slice(0, 4);

  return (
    <div className="section-enter space-y-10">
      {/* Hero Carousel + Video Trailer Toggle */}
      <GameSwiper
        games={featuredGames}
        libraryIds={libraryIds}
        onToggleLibrary={onToggleLibrary}
        onAddToBag={onAddToBag}
      />

      {/* Games on Promotion */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-wide text-white">
            Games on Promotion
          </h2>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanpop transition hover:text-white"
          >
            <span>View More Games</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promoGames.map((game) => (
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
    </div>
  );
}
