import { useState, useRef, useEffect } from 'react';
import {
  Heart,
  ShoppingBag,
  Search,
  Menu,
  Settings,
  ChevronDown,
  Globe,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { getInitials, getAccentClasses } from './AccountSettingsModal';

export default function Header({
  activeSection,
  onSelectSection,
  onToggleCollapse,
  libraryCount,
  bagCount,
  quickSearch,
  onQuickSearchChange,
  profile,
  onOpenSettings,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const accent = getAccentClasses(profile?.accent);
  const initials = getInitials(profile?.name);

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
            <BrandLogo className="h-8 w-8 shrink-0" />
            <span className="font-display text-xl font-bold tracking-wide text-white">MAININ</span>
          </button>
        </div>

        {/* Center: Wide Pill Search */}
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

        {/* Right: Library, Bag, Interactive Account Pill */}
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

          {/* Interactive Account Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Account menu"
              className={`flex items-center gap-2 rounded-full border p-1 transition lg:py-1.5 lg:pl-1.5 lg:pr-3 ${
                menuOpen
                  ? 'border-cgpurple bg-elevated'
                  : 'border-white/10 bg-panel hover:border-white/25 hover:bg-elevated'
              }`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full ${accent.bg} font-mono text-xs font-bold text-white lg:h-7 lg:w-7`}
              >
                {initials}
              </span>
              <div className="hidden text-left leading-tight lg:block">
                <p className="max-w-[110px] truncate text-xs font-semibold text-white">
                  {profile?.name || 'Tubagus'}
                </p>
                <p className="text-[10px] text-zinc-400">{profile?.tier || 'Pro Player'}</p>
              </div>
              <ChevronDown
                className={`hidden h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 lg:block ${
                  menuOpen ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-white/10 bg-navbg p-2 shadow-2xl shadow-black/60 backdrop-blur-md"
              >
                {/* Account Summary */}
                <div className="mb-1.5 rounded-xl bg-panel/80 px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${accent.bg} font-mono text-xs font-bold text-white`}
                    >
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">
                        {profile?.name || 'Tubagus'}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400">
                        {profile?.email || 'fitrantubagus@gmail.com'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2 text-[10px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {profile?.tier || 'Pro Player'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {(profile?.region || 'Indonesia (IDR)').split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Menu Actions */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSettings();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-white transition hover:bg-cgpurple/20 hover:text-cglight"
                >
                  <Settings className="h-4 w-4 text-zinc-400" />
                  <span>Account Settings</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectSection('library');
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4 text-zinc-400" />
                    <span>My Library</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">{libraryCount}</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectSection('bag');
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <ShoppingBag className="h-4 w-4 text-zinc-400" />
                    <span>My Shopping Bag</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">{bagCount}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
