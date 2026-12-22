import { Heart, ShoppingBag, Star, Play } from 'lucide-react';
import { formatRp, getFinalPrice } from '../utils/format';

export default function GameCard({
  game,
  inLibrary,
  inBag,
  onToggleLibrary,
  onAddToBag,
  onWatchTrailer,
}) {
  const finalPrice = getFinalPrice(game);
  const badge =
    game.discount >= 0.4
      ? { label: 'HOT', cls: 'bg-[#FF5E3A] text-white' }
      : game.rating >= 4.9
      ? { label: 'TOP', cls: 'bg-acidlime text-obsidian' }
      : null;

  return (
    <article className="cg-tile group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel">
      {/* 16:9 CrazyGames-Style Artwork Tile with Hover Trailer Trigger */}
      <div className="relative aspect-[16/9] overflow-hidden bg-obsidian">
        <img
          src={game.img}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Hover Violet Scrim + Watch Trailer Trigger */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-obsidian/90 via-cgpurple/30 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onWatchTrailer?.(game)}
            className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-acidlime px-4 py-2 text-xs font-extrabold text-obsidian shadow-lg transition duration-200 hover:bg-white group-hover:translate-y-0"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch Trailer
          </button>
        </div>

        {/* Top-left CrazyGames Corner Micro-Badges */}
        <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
          {badge && (
            <span className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${badge.cls}`}>
              {badge.label}
            </span>
          )}
          {game.discount > 0 && (
            <span className="rounded-md bg-cgpurple px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              -{Math.round(game.discount * 100)}%
            </span>
          )}
        </div>

        {/* Favorite Heart */}
        <button
          type="button"
          onClick={() => onToggleLibrary(game)}
          aria-label={inLibrary ? `Hapus ${game.title} dari Library` : `Simpan ${game.title} ke Library`}
          className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
            inLibrary
              ? 'bg-rose-500 text-white'
              : 'bg-obsidian/75 text-zinc-200 hover:bg-cgpurple hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${inLibrary ? 'fill-current' : ''}`} />
        </button>

        {/* Genre Pill */}
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-obsidian/80 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-200 backdrop-blur-md">
          {game.category}
        </span>
      </div>

      {/* Compact Card Info */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <span>{game.platform}</span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
              <Star className="h-3 w-3 fill-current" />
              {game.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1 line-clamp-1 font-display text-xl font-bold tracking-wide text-white transition group-hover:text-acidlime">
            {game.title}
          </h3>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
          <div>
            {game.discount > 0 && (
              <span className="block font-mono text-[11px] text-zinc-500 line-through tabular-nums">
                {formatRp(game.price)}
              </span>
            )}
            <p className="font-mono text-sm font-bold text-white tabular-nums">
              {formatRp(finalPrice)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAddToBag(game)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              inBag
                ? 'bg-cgpurple/25 text-cglight ring-1 ring-cgpurple/50'
                : 'bg-cgpurple text-white hover:bg-acidlime hover:text-obsidian'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {inBag ? 'In Bag' : 'Buy'}
          </button>
        </div>
      </div>
    </article>
  );
}
