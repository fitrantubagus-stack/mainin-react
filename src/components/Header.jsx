import { Heart, ShoppingBag, Search, Menu, Gamepad2 } from 'lucide-react';

export default function Header({
  activeSection,
  onSelectSection,
  onToggleCollapse,
  libraryCount,
  bagCount,
  quickSearch,
  onQuickSearchChange,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-navbg/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Collapse Toggle (Desktop) + Mobile Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden rounded-xl border border-white/10 bg-panel p-2 text-zinc-300 transition hover:border-cgpurple hover:text-white md:inline-flex"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="flex items-center gap-2 md:hidden"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cgpurple text-white">
              <Gamepad2 className="h-4 w-4" />
            </span>
            <span className="font-display text-xl font-bold tracking-wide text-white">MAININ</span>
          </button>
        </div>

        {/* Center: CrazyGames Signature Wide Pill Search */}
        <div className="relative flex-1 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={quickSearch}
            onChange={(e) => {
              onQuickSearchChange(e.target.value);
              if (activeSection !== 'categories') {
                onSelectSection('categories');
              }
            }}
            placeholder="Search games, genres, or deals..."
            className="w-full rounded-full border border-white/10 bg-elevated py-2.5 pl-11 pr-4 text-xs font-medium text-white placeholder-zinc-400 transition focus:border-cgpurple focus:bg-panel focus:outline-none sm:text-sm"
          />
        </div>

        {/* Right: Library, Bag, Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => onSelectSection('library')}
            aria-label="My Library"
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
              activeSection === 'library'
                ? 'border-cgpurple bg-cgpurple/20 text-cglight'
                : 'border-white/10 bg-panel text-zinc-200 hover:border-cgpurple hover:text-white'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[10px] font-bold text-white tabular-nums">
              {libraryCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('bag')}
            aria-label="My Shopping Bag"
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
              activeSection === 'bag'
                ? 'border-cgpurple bg-cgpurple text-white'
                : 'border-white/10 bg-panel text-zinc-200 hover:border-cgpurple hover:text-white'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-cgpurple px-1 font-mono text-[10px] font-bold text-white ring-2 ring-navbg tabular-nums">
              {bagCount}
            </span>
          </button>

          <div className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-panel py-1.5 pl-1.5 pr-3.5 lg:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cgpurple font-mono text-xs font-bold text-white">
              TF
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-white">Tubagus</p>
              <p className="text-[10px] text-cglight">Pro Player</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
