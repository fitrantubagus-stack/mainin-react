import { Heart, ShoppingBag, Star } from 'lucide-react';
import { formatRp, getFinalPrice } from '../utils/format';

export default function GameCard({ game, inLibrary, inBag, onToggleLibrary, onAddToBag }) {
  const finalPrice = getFinalPrice(game);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-white/20">
      {/* Poster Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-obsidian">
        <img
          src={game.img}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Favorite Heart Trigger */}
        <button
          type="button"
          onClick={() => onToggleLibrary(game)}
          aria-label={inLibrary ? `Hapus ${game.title} dari Library` : `Simpan ${game.title} ke Library`}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition ${
            inLibrary
              ? 'bg-rose-500 text-white'
              : 'bg-obsidian/70 text-zinc-200 hover:bg-white hover:text-obsidian'
          }`}
        >
          <Heart className={`h-4 w-4 ${inLibrary ? 'fill-current' : ''}`} />
        </button>

        {/* Genre Tag */}
        <span className="absolute bottom-3 left-3 rounded-md bg-obsidian/80 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur-md">
          {game.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{game.platform}</span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
              <Star className="h-3.5 w-3.5 fill-current" />
              {game.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1.5 line-clamp-1 font-display text-xl font-bold tracking-wide text-white">
            {game.title}
          </h3>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/[0.06] pt-3.5">
          <div>
            {game.discount > 0 ? (
              <div className="flex items-center gap-2">
                <span className="rounded bg-cyanpop px-1.5 py-0.5 font-mono text-[10px] font-bold text-obsidian">
                  -{Math.round(game.discount * 100)}%
                </span>
                <span className="font-mono text-[11px] text-zinc-500 line-through tabular-nums">
                  {formatRp(game.price)}
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-zinc-500">Base Game</span>
            )}
            <p className="mt-0.5 font-mono text-base font-bold text-white tabular-nums">
              {formatRp(finalPrice)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAddToBag(game)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              inBag
                ? 'bg-cyanpop/20 text-cyanpop ring-1 ring-cyanpop/40'
                : 'bg-white text-obsidian hover:bg-cyanpop'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {inBag ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
