import { useState, useEffect } from 'react';
import { X, Check, RotateCcw, ShieldCheck, Bell, PlayCircle, User } from 'lucide-react';

export const AVATAR_ACCENTS = [
  { id: 'violet', label: 'Electric Violet', bg: 'bg-cgpurple', ring: 'ring-cgpurple/40', swatch: '#6842FF' },
  { id: 'emerald', label: 'Emerald', bg: 'bg-emerald-500', ring: 'ring-emerald-500/40', swatch: '#10B981' },
  { id: 'sky', label: 'Cyan Pulse', bg: 'bg-sky-500', ring: 'ring-sky-500/40', swatch: '#0EA5E9' },
  { id: 'amber', label: 'Solar Amber', bg: 'bg-amber-500', ring: 'ring-amber-500/40', swatch: '#F59E0B' },
  { id: 'rose', label: 'Crimson', bg: 'bg-rose-500', ring: 'ring-rose-500/40', swatch: '#F43F5E' },
];

export const PLAYER_TIERS = ['Pro Player', 'Indie Explorer', 'Speedrunner', 'AAA Collector'];

export const REGIONS = ['Indonesia (IDR)', 'Singapore (SGD)', 'United States (USD)'];

export function getInitials(name = 'Tubagus') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function getAccentClasses(accentId) {
  return AVATAR_ACCENTS.find((a) => a.id === accentId) || AVATAR_ACCENTS[0];
}

export default function AccountSettingsModal({
  open,
  profile,
  onClose,
  onSave,
  onResetAll,
}) {
  const [form, setForm] = useState(profile);

  useEffect(() => {
    if (open) setForm(profile);
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const accent = getAccentClasses(form.accent);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = {
      ...form,
      name: form.name.trim() || 'Tubagus',
      email: form.email.trim() || 'fitrantubagus@gmail.com',
    };
    onSave(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-settings-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-navbg shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className={`flex h-10 w-10 items-center justify-center rounded-full ${accent.bg} font-mono text-sm font-bold text-white ring-4 ${accent.ring}`}>
              {getInitials(form.name)}
            </span>
            <div>
              <h2 id="account-settings-title" className="text-base font-bold text-white">
                Account Settings
              </h2>
              <p className="text-xs text-zinc-400">
                Kelola profil pemain &amp; preferensi MAININ Store
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account settings"
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-5">
          {/* Display Name & Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="acc-name" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                <User className="h-3.5 w-3.5 text-zinc-400" />
                Display Name
              </label>
              <input
                id="acc-name"
                type="text"
                maxLength={28}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-elevated px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-cgpurple focus:outline-none"
                placeholder="Nama pemain"
              />
            </div>

            <div>
              <label htmlFor="acc-email" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Email Account
              </label>
              <input
                id="acc-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-elevated px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-cgpurple focus:outline-none"
                placeholder="email@domain.com"
              />
            </div>
          </div>

          {/* Player Tier & Region */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="acc-tier" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Player Badge
              </label>
              <select
                id="acc-tier"
                value={form.tier}
                onChange={(e) => setForm({ ...form, tier: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-elevated px-3.5 py-2.5 text-sm text-white transition focus:border-cgpurple focus:outline-none"
              >
                {PLAYER_TIERS.map((tier) => (
                  <option key={tier} value={tier} className="bg-navbg text-white">
                    {tier}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="acc-region" className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Store Region
              </label>
              <select
                id="acc-region"
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-elevated px-3.5 py-2.5 text-sm text-white transition focus:border-cgpurple focus:outline-none"
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region} className="bg-navbg text-white">
                    {region}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Avatar Accent Picker */}
          <div>
            <p className="mb-2 text-xs font-semibold text-zinc-300">Avatar Accent Color</p>
            <div className="flex flex-wrap items-center gap-2.5">
              {AVATAR_ACCENTS.map((item) => {
                const selected = form.accent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setForm({ ...form, accent: item.id })}
                    title={item.label}
                    aria-label={item.label}
                    aria-pressed={selected}
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                      selected ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-navbg' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: item.swatch }}
                  >
                    {selected && <Check className="h-4 w-4 text-white stroke-[2.6]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferences Toggles */}
          <div className="space-y-2.5 rounded-xl border border-white/[0.07] bg-panel/70 p-3.5">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-xs text-zinc-200">
                <Bell className="h-4 w-4 text-zinc-400" />
                <span>
                  <strong className="block font-semibold text-white">Deal &amp; Wishlist Alerts</strong>
                  <span className="text-[11px] text-zinc-400">Notifikasi promo game favorit di Library</span>
                </span>
              </span>
              <input
                type="checkbox"
                checked={form.notifications}
                onChange={(e) => setForm({ ...form, notifications: e.target.checked })}
                className="h-4 w-4 rounded border-white/20 bg-elevated accent-cgpurple"
              />
            </label>

            <div className="border-t border-white/[0.06]" />

            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-xs text-zinc-200">
                <PlayCircle className="h-4 w-4 text-zinc-400" />
                <span>
                  <strong className="block font-semibold text-white">Cinema Trailer HD</strong>
                  <span className="text-[11px] text-zinc-400">Putar trailer langsung saat modal dibuka</span>
                </span>
              </span>
              <input
                type="checkbox"
                checked={form.autoplayTrailer}
                onChange={(e) => setForm({ ...form, autoplayTrailer: e.target.checked })}
                className="h-4 w-4 rounded border-white/20 bg-elevated accent-cgpurple"
              />
            </label>
          </div>

          {/* Local Storage Notice + Footer Actions */}
          <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Data
            </button>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 bg-panel px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cgpurple px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-cgpurple/25 transition hover:bg-cgpurple/90"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
