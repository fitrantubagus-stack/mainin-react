import { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Play, X, ShoppingBag, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatRp, getFinalPrice } from '../utils/format';

import 'swiper/css';
import 'swiper/css/navigation';

export default function GameSwiper({ games, libraryIds, onToggleLibrary, onAddToBag }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playingTrailerId, setPlayingTrailerId] = useState(null);
  const swiperRef = useRef(null);

  if (!games || games.length === 0) return null;

  const toggleTrailer = (gameId) => {
    setPlayingTrailerId((prev) => (prev === gameId ? null : gameId));
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Main Hero Swiper Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-panel xl:col-span-9">
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          loop
          autoplay={playingTrailerId ? false : { delay: 5000, disableOnInteraction: false }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIdx(swiper.realIndex);
            setPlayingTrailerId(null);
          }}
          className="h-[420px] sm:h-[460px] lg:h-[500px]"
        >
          {games.map((game) => {
            const isVideoActive = playingTrailerId === game.id;
            const inLibrary = libraryIds.includes(game.id);
            const finalPrice = getFinalPrice(game);

            return (
              <SwiperSlide key={game.id}>
                <div className="relative h-full w-full overflow-hidden bg-obsidian">
                  {isVideoActive ? (
                    <div className="relative h-full w-full bg-black">
                      <iframe
                        src={game.trailer}
                        title={`${game.title} Official Trailer`}
                        className="h-full w-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <button
                        type="button"
                        onClick={() => setPlayingTrailerId(null)}
                        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-rose-600"
                      >
                        <X className="h-4 w-4" />
                        Tutup Trailer
                      </button>
                    </div>
                  ) : (
                    <>
                      <img
                        src={game.img}
                        alt={game.title}
                        className="h-full w-full object-cover object-center"
                      />
                      {/* Clean directional gradient scrim for sharp legibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/40 to-transparent" />

                      {/* Slide Content Overlay */}
                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                        <div className="max-w-xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                              {game.category}
                            </span>
                            {game.discount > 0 && (
                              <span className="rounded-md bg-cyanpop px-2.5 py-1 font-mono text-[11px] font-bold text-obsidian">
                                -{Math.round(game.discount * 100)}%
                              </span>
                            )}
                          </div>

                          <h2 className="mt-3 font-display text-4xl font-bold leading-none tracking-wide text-white sm:text-5xl">
                            {game.title}
                          </h2>

                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-300">
                            {game.description}
                          </p>

                          <div className="mt-4 flex items-baseline gap-3">
                            {game.discount > 0 && (
                              <span className="font-mono text-sm text-zinc-400 line-through tabular-nums">
                                {formatRp(game.price)}
                              </span>
                            )}
                            <span className="font-mono text-xl font-bold text-white tabular-nums">
                              {formatRp(finalPrice)}
                            </span>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => onAddToBag(game)}
                              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-obsidian transition hover:bg-cyanpop"
                            >
                              <ShoppingBag className="h-4 w-4" />
                              Order Now
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleTrailer(game.id)}
                              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyanpop hover:bg-cyanpop/20"
                            >
                              <Play className="h-4 w-4 fill-current" />
                              Watch Trailer
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleLibrary(game)}
                              aria-label={inLibrary ? 'Hapus dari My Library' : 'Simpan ke My Library'}
                              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-md transition ${
                                inLibrary
                                  ? 'border-rose-500 bg-rose-500/20 text-rose-400'
                                  : 'border-white/25 bg-white/10 text-white hover:border-white'
                              }`}
                            >
                              <Heart className={`h-4 w-4 ${inLibrary ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Carousel Prev/Next Controls */}
        {!playingTrailerId && (
          <div className="absolute bottom-6 right-6 z-20 hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Slide sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition hover:border-cyanpop hover:text-cyanpop"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Slide berikutnya"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition hover:border-cyanpop hover:text-cyanpop"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Epic-Style Right Vertical Selector List (Desktop xl+) */}
      <div className="hidden flex-col gap-2.5 xl:col-span-3 xl:flex">
        {games.map((game, idx) => {
          const isCurrent = activeIdx === idx;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                setPlayingTrailerId(null);
                swiperRef.current?.slideToLoop(idx);
              }}
              className={`group flex flex-1 items-center gap-3 rounded-2xl border p-3 text-left transition ${
                isCurrent
                  ? 'border-cyanpop/50 bg-elevated text-white'
                  : 'border-white/[0.06] bg-panel text-zinc-400 hover:border-white/15 hover:text-white'
              }`}
            >
              <img
                src={game.img}
                alt={game.title}
                className="h-16 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-xs font-bold leading-snug text-white">
                  {game.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-cyanpop tabular-nums">
                  {formatRp(getFinalPrice(game))}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
