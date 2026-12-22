import { Heart, ShoppingBag, Search, Menu } from 'lucide-react';

export default function Header({
  activeSection,
  onSelectSection,
  onToggleCollapse,
  libraryCount,
  bagCount,
  quickSearch,
  onQuickSearchChange,
}) {
  const titles = {
    home: 'Discover Store',
    categories: 'Browse Categories',
    library: 'My Library',
    bag: 'My Shopping Bag',
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-obsidian/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden rounded-lg border border-white/10 bg-panel p-2 text-zinc-300 transition hover:border-white/25 hover:text-white md:inline-flex"
          >
            <Menu className="h-4 w-4" />
          </button>

          <h1 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
            {titles[activeSection] || 'MAININ Store'}
          </h1>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Quick Search Bar */}
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => {
                onQuickSearchChange(e.target.value);
                if (activeSection !== 'categories') {
                  onSelectSection('categories');
                }
              }}
              placeholder="Search games..."
              className="w-48 rounded-full border border-white/10 bg-panel py-2 pl-10 pr-4 text-xs text-white placeholder-zinc-400 transition focus:w-64 focus:border-cyanpop focus:outline-none lg:w-64"
            />
          </div>

          {/* Library Quick Button */}
          <button
            type="button"
            onClick={() => onSelectSection('library')}
            aria-label="My Library"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-panel text-zinc-200 transition hover:border-cyanpop hover:text-cyanpop"
          >
            <Heart className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[10px] font-bold text-white tabular-nums">
              {libraryCount}
            </span>
          </button>

          {/* Bag Quick Button */}
          <button
            type="button"
            onClick={() => onSelectSection('bag')}
            aria-label="My Shopping Bag"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-panel text-zinc-200 transition hover:border-cyanpop hover:text-cyanpop"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-cyanpop px-1 font-mono text-[10px] font-bold text-obsidian tabular-nums">
              {bagCount}
            </span>
          </button>

          {/* User Profile Pill */}
          <div className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-panel py-1.5 pl-2 pr-3.5 lg:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyanpop/20 font-mono text-xs font-bold text-cyanpop">
              TF
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-white">Tubagus</p>
              <p className="text-[10px] text-zinc-400">Pro Member</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
