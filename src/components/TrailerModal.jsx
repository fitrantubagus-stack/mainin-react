import { useEffect } from 'react';
import { X, ShoppingBag, Heart, Star } from 'lucide-react';
import { formatRp, getFinalPrice } from '../utils/format';

export default function TrailerModal({
  game,
  inLibrary,
  inBag,
  onClose,
  onToggleLibrary,
  onAddToBag,
}) {
  useEffect(() => {
    if (!game) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game, onClose]);

  if (!game) return null;

  const finalPrice = getFinalPrice(game);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
      />

      <div className="modal-pop relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-cgpurple/40 bg-navbg shadow-2xl shadow-cgpurple/25">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-cgpurple/25 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cglight">
                {game.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                <Star className="h-3.5 w-3.5 fill-current" />
                {game.rating.toFixed(1)}
              </span>
              {game.discount > 0 && (
                <span className="rounded-full bg-acidlime px-2 py-0.5 font-mono text-[10px] font-extrabold text-obsidian">
                  -{Math.round(game.discount * 100)}%
                </span>
              )}
            </div>
            <h2
              id="trailer-modal-title"
              className="mt-1 truncate font-display text-2xl font-bold tracking-wide text-white sm:text-3xl"
            >
              {game.title} — Official Trailer
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup trailer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel text-zinc-300 transition hover:bg-rose-600 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 16:9 YouTube Player */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={game.trailer}
            title={`${game.title} Official Trailer`}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-lg text-xs leading-relaxed text-zinc-300">
            {game.description}
          </p>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="mr-1 text-right">
              {game.discount > 0 && (
                <span className="block font-mono text-[11px] text-zinc-500 line-through tabular-nums">
                  {formatRp(game.price)}
                </span>
              )}
              <span className="font-mono text-lg font-bold text-white tabular-nums">
                {formatRp(finalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleLibrary(game)}
              aria-label={inLibrary ? 'Hapus dari My Library' : 'Simpan ke My Library'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
                inLibrary
                  ? 'border-rose-500 bg-rose-500/20 text-rose-400'
                  : 'border-white/15 bg-panel text-white hover:border-cglight'
              }`}
            >
              <Heart className={`h-4 w-4 ${inLibrary ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => onAddToBag(game)}
              className="inline-flex items-center gap-2 rounded-full bg-acidlime px-5 py-2.5 text-xs font-extrabold text-obsidian transition hover:bg-white"
            >
              <ShoppingBag className="h-4 w-4" />
              {inBag ? 'In Bag' : 'Order Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
