import { Home, LayoutGrid, Heart, ShoppingBag, PanelLeftClose, PanelLeftOpen, Gamepad2 } from 'lucide-react';

export default function SideMenu({
  activeSection,
  onSelectSection,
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
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:flex flex-col justify-between border-r border-white/[0.08] bg-[#141418] transition-all duration-300 ease-out shrink-0 sticky top-0 h-screen ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4">
          {/* Brand Header */}
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} mb-8 px-1`}>
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyanpop text-obsidian">
                <Gamepad2 className="h-5 w-5 stroke-[2.3]" />
              </span>
              {!collapsed && (
                <div className="leading-none">
                  <span className="font-display text-2xl font-bold tracking-wide text-white">MAININ</span>
                  <span className="block text-[10px] font-medium uppercase tracking-widest text-zinc-400">Game Store</span>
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

          {/* Navigation Items */}
          <nav className="space-y-1.5" aria-label="Menu utama">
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
                    collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                  } rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-cyanpop/15 text-cyanpop ring-1 ring-cyanpop/30'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-cyanpop' : 'text-zinc-400 group-hover:text-white'}`} />
                    {!collapsed && <span>{item.label}</span>}
                  </span>

                  {!collapsed && item.badge > 0 && (
                    <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'bg-cyanpop text-obsidian' : 'bg-white/10 text-zinc-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}

                  {collapsed && item.badge > 0 && (
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyanpop" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Store Footer */}
        <div className="border-t border-white/[0.08] p-4">
          {!collapsed ? (
            <div className="rounded-xl bg-panel p-3.5 ring-1 ring-white/[0.06]">
              <p className="text-xs font-semibold text-white">Winter Sale 2026</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                Diskon hingga 60% untuk judul AAA pilihan PC.
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" title="Server Online" />
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#141418]/95 px-2 py-2 backdrop-blur-md md:hidden"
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
                isActive ? 'text-cyanpop' : 'text-zinc-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute right-1.5 top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-cyanpop px-1 font-mono text-[10px] font-bold text-obsidian tabular-nums">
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
