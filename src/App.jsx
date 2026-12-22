import { useState, useEffect } from 'react';
import SideMenu from './components/SideMenu';
import Header from './components/Header';
import Home from './pages/Home';
import Categories from './pages/Categories';
import MyLibrary from './pages/MyLibrary';
import MyBag from './pages/MyBag';
import TrailerModal from './components/TrailerModal';
import AccountSettingsModal from './components/AccountSettingsModal';

const LIB_KEY = 'mainin_library_v1';
const BAG_KEY = 'mainin_bag_v1';
const PROFILE_KEY = 'mainin_profile_v1';

const DEFAULT_PROFILE = {
  name: 'Tubagus',
  tier: 'Pro Player',
  email: 'fitrantubagus@gmail.com',
  region: 'Indonesia (IDR)',
  accent: 'violet',
  notifications: true,
  autoplayTrailer: true,
};

export default function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [trailerGame, setTrailerGame] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [profile, setProfile] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      return saved && typeof saved === 'object' ? { ...DEFAULT_PROFILE, ...saved } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [libraryIds, setLibraryIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LIB_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [bagItems, setBagItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetch('./api/gamesData.json')
      .then((res) => res.json())
      .then((data) => {
        setGames(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LIB_KEY, JSON.stringify(libraryIds));
    } catch {}
  }, [libraryIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bagItems));
    } catch {}
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const handleSelectGenre = (genre) => {
    setSelectedGenre(genre);
    setActiveSection('categories');
  };

  const handleToggleLibrary = (game) => {
    setLibraryIds((prev) => {
      const exists = prev.includes(game.id);
      notify(exists ? `Removed "${game.title}" from Library` : `Saved "${game.title}" to My Library`);
      return exists ? prev.filter((id) => id !== game.id) : [...prev, game.id];
    });
  };

  const handleAddToBag = (game) => {
    setBagItems((prev) => {
      const found = prev.find((item) => item.id === game.id);
      if (found) {
        return prev.map((item) => (item.id === game.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id: game.id, qty: 1 }];
    });
    notify(`Added "${game.title}" to My Bag`);
  };

  const handleUpdateQty = (id, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromBag = (id) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => setBagItems([]);

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile);
    notify('Account settings saved');
  };

  const handleResetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setLibraryIds([]);
    setBagItems([]);
    notify('Demo data & profile reset to defaults');
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);
  const bagIds = bagItems.map((item) => item.id);

  return (
    <div className="flex min-h-screen bg-obsidian text-zinc-100">
      <SideMenu
        activeSection={activeSection}
        selectedGenre={selectedGenre}
        onSelectSection={setActiveSection}
        onSelectGenre={handleSelectGenre}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        libraryCount={libraryIds.length}
        bagCount={bagCount}
      />

      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <Header
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          libraryCount={libraryIds.length}
          bagCount={bagCount}
          quickSearch={searchQuery}
          onQuickSearchChange={setSearchQuery}
          profile={profile}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1480px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-60 animate-pulse rounded-2xl bg-panel" />
              ))}
            </div>
          ) : (
            <>
              {activeSection === 'home' && (
                <Home
                  games={games}
                  libraryIds={libraryIds}
                  bagIds={bagIds}
                  onToggleLibrary={handleToggleLibrary}
                  onAddToBag={handleAddToBag}
                  onWatchTrailer={setTrailerGame}
                  onExploreAll={() => {
                    setSelectedGenre('All');
                    setActiveSection('categories');
                  }}
                  onSelectGenre={handleSelectGenre}
                />
              )}

              {activeSection === 'categories' && (
                <Categories
                  games={games}
                  selectedGenre={selectedGenre}
                  onSelectGenre={setSelectedGenre}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  libraryIds={libraryIds}
                  bagIds={bagIds}
                  onToggleLibrary={handleToggleLibrary}
                  onAddToBag={handleAddToBag}
                  onWatchTrailer={setTrailerGame}
                />
              )}

              {activeSection === 'library' && (
                <MyLibrary
                  games={games}
                  libraryIds={libraryIds}
                  bagIds={bagIds}
                  onToggleLibrary={handleToggleLibrary}
                  onAddToBag={handleAddToBag}
                  onWatchTrailer={setTrailerGame}
                  onBrowse={() => setActiveSection('categories')}
                />
              )}

              {activeSection === 'bag' && (
                <MyBag
                  games={games}
                  bagItems={bagItems}
                  onUpdateQty={handleUpdateQty}
                  onRemoveFromBag={handleRemoveFromBag}
                  onClearBag={handleClearBag}
                  onBrowse={() => setActiveSection('home')}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Global Cinema Trailer Modal */}
      <TrailerModal
        game={trailerGame}
        inLibrary={trailerGame ? libraryIds.includes(trailerGame.id) : false}
        inBag={trailerGame ? bagIds.includes(trailerGame.id) : false}
        onClose={() => setTrailerGame(null)}
        onToggleLibrary={handleToggleLibrary}
        onAddToBag={handleAddToBag}
      />

      {/* Account Settings Modal */}
      <AccountSettingsModal
        open={settingsOpen}
        profile={profile}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveProfile}
        onResetAll={handleResetAll}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 right-5 z-50 rounded-full border border-cgpurple/40 bg-navbg/95 px-5 py-2.5 text-xs font-semibold text-white shadow-xl shadow-cgpurple/20 backdrop-blur-md md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
