import { Heart } from 'lucide-react';
import GameCard from '../components/GameCard';

export default function MyLibrary({
  games,
  libraryIds,
  bagIds,
  onToggleLibrary,
  onAddToBag,
  onWatchTrailer,
  onBrowse,
}) {
  const savedGames = games.filter((g) => libraryIds.includes(g.id));

  return (
    <div className="section-enter space-y-6">
      <h1 className="font-display text-3xl font-bold tracking-wide text-white">My Library</h1>

      {savedGames.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {savedGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              inLibrary
              inBag={bagIds.includes(game.id)}
              onToggleLibrary={onToggleLibrary}
              onAddToBag={onAddToBag}
              onWatchTrailer={onWatchTrailer}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-panel px-6 py-20 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated text-rose-400">
            <Heart className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white">Your Library is Empty</h2>
          <p className="mt-1.5 max-w-sm text-sm text-zinc-400">
            Klik ikon hati pada game favoritmu untuk menyimpannya di My Library.
          </p>
          <button
            type="button"
            onClick={onBrowse}
            className="mt-6 rounded-full bg-cgpurple px-6 py-2.5 text-xs font-bold text-white transition hover:bg-cglight"
          >
            Explore Games
          </button>
        </div>
      )}
    </div>
  );
}
