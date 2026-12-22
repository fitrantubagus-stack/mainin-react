import {
  Home,
  LayoutGrid,
  Heart,
  ShoppingBag,
  PanelLeftClose,
  PanelLeftOpen,
  Gamepad2,
  Swords,
  Flame,
  Crosshair,
  Car,
  Sparkles,
} from 'lucide-react';

const GENRE_SHORTCUTS = [
  { id: 'All', label: 'All Games', icon: Sparkles },
  { id: 'RPG', label: 'RPG', icon: Swords },
  { id: 'Action', label: 'Action', icon: Flame },
  { id: 'FPS', label: 'FPS', icon: Crosshair },
  { id: 'Racing', label: 'Racing', icon: Car },
];

export default function SideMenu({
  activeSection,
  selectedGenre,
  onSelectSection,
  onSelectGenre,
  collapsed,
  onToggleCollapse,
  libraryCount,
  bagCount,
}) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, badge: null },
    { id: 'categories', label: 'Categories', icon: LayoutGrid, badge: null },
    { id: 'library', label: 'My Library', icon: Heart, badge: libraryCount },
    { id: 'bag', label: 'My Bag', icon: ShoppingBag, badge: bagCount },
  ];

  return (
    <>
      {/* Desktop CrazyGames-Style Collapsible Sidebar */}
      <aside
        className={`hidden md:flex flex-col justify-between border-r border-white/[0.07] bg-navbg transition-all duration-300 ease-out shrink-0 sticky top-0 h-screen ${
          collapsed ? 'w-[76px]' : 'w-60'
        }`}
      >
        <div className="flex flex-col overflow-y-auto p-3.5">
          {/* Brand Row */}
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} mb-6 px-1`}>
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cgpurple text-white shadow-lg shadow-cgpurple/30">
                <Gamepad2 className="h-5 w-5 stroke-[2.3]" />
              </span>
              {!collapsed && (
                <div className="leading-none">
                  <span className="font-display text-2xl font-bold tracking-wide text-white">MAININ</span>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-cglight">
                    Game Store
                  </span>
                </div>
              )}
            </button>

            {!collapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Perkecil sidebar"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )}
          </div>

          {collapsed && (
            <div className="mb-4 flex justify-center">
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Perbesar sidebar"
                className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Primary Navigation */}
          <nav className="space-y-1" aria-label="Menu utama">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center ${
                    collapsed ? 'justify-center px-2' : 'justify-between px-3'
                  } rounded-xl py-2.5 text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-cgpurple text-white shadow-md shadow-cgpurple/25'
                      : 'text-zinc-300 hover:bg-elevated hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-cglight'}`} />
                    {!collapsed && <span>{item.label}</span>}
                  </span>

                  {!collapsed && item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                        isActive ? 'bg-white text-cgpurple' : 'bg-cgpurple/20 text-cglight'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {collapsed && item.badge > 0 && (
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cglight" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CrazyGames-style Genre Shortcuts */}
          <div className="my-5 border-t border-white/[0.07] pt-4">
            {!collapsed && (
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Genres
              </p>
            )}
            <div className="space-y-1">
              {GENRE_SHORTCUTS.map((g) => {
                const Icon = g.icon;
                const active = activeSection === 'categories' && selectedGenre === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onSelectGenre(g.id)}
                    title={collapsed ? g.label : undefined}
                    className={`group flex w-full items-center ${
                      collapsed ? 'justify-center px-2' : 'gap-3 px-3'
                    } rounded-xl py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-cgpurple/20 text-cglight ring-1 ring-cgpurple/40'
                        : 'text-zinc-400 hover:bg-elevated hover:text-white'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-cglight' : 'text-zinc-400 group-hover:text-cglight'}`} />
                    {!collapsed && <span>{g.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Promo Pill */}
        <div className="border-t border-white/[0.07] p-3.5">
          {!collapsed ? (
            <div className="rounded-xl bg-gradient-to-br from-cgpurple/25 via-panel to-panel p-3.5 ring-1 ring-cgpurple/30">
              <p className="text-xs font-bold text-white">Winter Game Fest</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                Hemat hingga 60% untuk koleksi AAA pilihan PC.
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" title="Store Online" />
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/10 bg-navbg/95 px-2 py-2 backdrop-blur-md md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`relative flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                isActive ? 'text-cglight' : 'text-zinc-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute right-1.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-cgpurple px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
