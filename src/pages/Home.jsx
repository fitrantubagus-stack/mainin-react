import { ArrowRight, Flame, Sparkles, Swords, Crosshair, Car, Zap } from 'lucide-react';
import GameSwiper from '../components/GameSwiper';
import GameCard from '../components/GameCard';

const MOOD_COLLECTIONS = [
  {
    genre: 'RPG',
    title: 'Boss Rush & Open World',
    sub: 'Epic RPG Adventures',
    icon: Swords,
    grad: 'from-violet-600/35 via-panel to-panel hover:border-violet-400/60',
    iconCls: 'bg-violet-500/20 text-violet-300',
  },
  {
    genre: 'Action',
    title: 'High-Octane Action',
    sub: 'Cinematic Combat',
    icon: Zap,
    grad: 'from-orange-500/30 via-panel to-panel hover:border-orange-400/60',
    iconCls: 'bg-orange-500/20 text-orange-300',
  },
  {
    genre: 'FPS',
    title: 'Tactical Shooters',
    sub: 'Competitive Arena',
    icon: Crosshair,
    grad: 'from-cyan-500/30 via-panel to-panel hover:border-cyan-400/60',
    iconCls: 'bg-cyan-500/20 text-cyan-300',
  },
  {
    genre: 'Racing',
    title: 'Turbo Street Racing',
    sub: 'Full Throttle',
    icon: Car,
    grad: 'from-lime-400/25 via-panel to-panel hover:border-acidlime/60',
    iconCls: 'bg-acidlime/15 text-acidlime',
  },
];

export default function Home({
  games,
  libraryIds,
  bagIds,
  onToggleLibrary,
  onAddToBag,
  onWatchTrailer,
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

      {/* CrazyGames-Style Mood / Collection Gradient Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {MOOD_COLLECTIONS.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.genre}
              type="button"
              onClick={() => onSelectGenre(m.genre)}
              className={`group flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-gradient-to-r p-3.5 text-left transition duration-200 hover:-translate-y-0.5 ${m.grad}`}
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition group-hover:scale-110 ${m.iconCls}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-white sm:text-sm">{m.title}</p>
                <p className="truncate text-[11px] text-zinc-400">{m.sub}</p>
              </div>
            </button>
          );
        })}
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
              onWatchTrailer={onWatchTrailer}
            />
          ))}
        </div>
      </section>

      {/* Rail 2: Top Picks & Deals */}
      {moreGames.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-acidlime" />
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
                onWatchTrailer={onWatchTrailer}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
