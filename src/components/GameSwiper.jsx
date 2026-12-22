import { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Play, X, ShoppingBag, Heart, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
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
    <div className="relative">
      {/* Subtle Animated Violet Ambient Spotlight */}
      <div
        className="spotlight-glow pointer-events-none absolute -inset-x-4 -top-6 -z-10 h-64 rounded-full bg-cgpurple/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Main Hero Spotlight Swiper */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-panel xl:col-span-8">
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
          className="h-[380px] sm:h-[430px] lg:h-[460px]"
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
                        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/85 px-4 py-2 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-rose-600"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/45 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-8">
                        <div className="max-w-lg">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5E3A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                              <Flame className="h-3 w-3" />
                              Featured
                            </span>
                            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
                              {game.category}
                            </span>
                            {game.discount > 0 && (
                              <span className="rounded-full bg-cgpurple px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                                -{Math.round(game.discount * 100)}%
                              </span>
                            )}
                          </div>

                          <h2 className="mt-2.5 font-display text-4xl font-bold leading-none tracking-wide text-white sm:text-5xl">
                            {game.title}
                          </h2>

                          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                            {game.description}
                          </p>

                          <div className="mt-3.5 flex items-baseline gap-2.5">
                            {game.discount > 0 && (
                              <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                                {formatRp(game.price)}
                              </span>
                            )}
                            <span className="font-mono text-xl font-bold text-white tabular-nums">
                              {formatRp(finalPrice)}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => onAddToBag(game)}
                              className="inline-flex items-center gap-2 rounded-full bg-acidlime px-6 py-2.5 text-sm font-extrabold text-obsidian shadow-lg shadow-acidlime/20 transition hover:bg-white"
                            >
                              <ShoppingBag className="h-4 w-4" />
                              Order Now
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleTrailer(game.id)}
                              className="inline-flex items-center gap-2 rounded-full border border-cglight/45 bg-cgpurple/30 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-acidlime hover:bg-cgpurple"
                            >
                              <Play className="h-4 w-4 fill-current" />
                              Watch Trailer
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleLibrary(game)}
                              aria-label={inLibrary ? 'Hapus dari My Library' : 'Simpan ke My Library'}
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
                                inLibrary
                                  ? 'border-rose-500 bg-rose-500/25 text-rose-400'
                                  : 'border-white/25 bg-obsidian/65 text-white hover:border-white'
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

        {!playingTrailerId && (
          <div className="absolute bottom-5 right-5 z-20 hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Slide sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian/75 text-white backdrop-blur-md transition hover:border-cgpurple hover:bg-cgpurple"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Slide berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian/75 text-white backdrop-blur-md transition hover:border-cgpurple hover:bg-cgpurple"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* CrazyGames-Style 2x2 Visual Tile Mosaic Picker (Desktop xl+) */}
      <div className="hidden grid-cols-2 gap-3 xl:col-span-4 xl:grid">
        {games.slice(0, 4).map((game, idx) => {
          const isCurrent = activeIdx === idx;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                setPlayingTrailerId(null);
                swiperRef.current?.slideToLoop(idx);
              }}
              className={`group relative overflow-hidden rounded-2xl border text-left transition ${
                isCurrent
                  ? 'border-cgpurple ring-2 ring-cgpurple/50'
                  : 'border-white/[0.08] hover:border-cgpurple/70'
              }`}
            >
              <img
                src={game.img}
                alt={game.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/30 to-transparent" />
              {game.discount > 0 && (
                <span className="absolute left-2.5 top-2.5 rounded-md bg-cgpurple px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  -{Math.round(game.discount * 100)}%
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="line-clamp-1 text-xs font-bold text-white">{game.title}</p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-cglight tabular-nums">
                  {formatRp(getFinalPrice(game))}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
    </div>
  );
}
