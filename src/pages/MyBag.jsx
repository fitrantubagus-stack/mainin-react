import { useState } from 'react';
import { Trash2, ShoppingBag, CheckCircle2, Plus, Minus } from 'lucide-react';
import { formatRp, getFinalPrice } from '../utils/format';

export default function MyBag({
  games,
  bagItems,
  onUpdateQty,
  onRemoveFromBag,
  onClearBag,
  onBrowse,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  const detailedItems = bagItems
    .map((entry) => {
      const game = games.find((g) => g.id === entry.id);
      return game ? { ...game, qty: entry.qty } : null;
    })
    .filter(Boolean);

  const originalTotal = detailedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = detailedItems.reduce((sum, item) => sum + getFinalPrice(item) * item.qty, 0);
  const totalSavings = originalTotal - finalTotal;

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearBag();
  };

  if (checkedOut) {
    return (
      <div className="section-enter flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-panel px-6 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-white">Order Confirmed!</h2>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          Lisensi digital game pilihanmu sudah masuk ke akun MAININ dan siap diunduh kapan saja.
        </p>
        <button
          type="button"
          onClick={() => {
            setCheckedOut(false);
            onBrowse();
          }}
          className="mt-6 rounded-full bg-cgpurple px-6 py-3 text-xs font-bold text-white transition hover:bg-cglight"
        >
          Back to Store
        </button>
      </div>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <div className="section-enter flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-panel px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated text-cglight">
          <ShoppingBag className="h-7 w-7" />
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold text-white">Your Shopping Bag is Empty</h2>
        <p className="mt-1.5 max-w-sm text-sm text-zinc-400">
          Tambahkan game dari halaman Home atau Categories untuk melihat ringkasan pembelian.
        </p>
        <button
          type="button"
          onClick={onBrowse}
          className="mt-6 rounded-full bg-cgpurple px-6 py-2.5 text-xs font-bold text-white transition hover:bg-cglight"
        >
          Browse Games
        </button>
      </div>
    );
  }

  return (
    <div className="section-enter space-y-6">
      <h1 className="font-display text-3xl font-bold tracking-wide text-white">My Shopping Bag</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-panel lg:col-span-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/[0.08] bg-elevated/60 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Game</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Qty</th>
                  <th className="px-4 py-3.5">Total</th>
                  <th className="px-4 py-3.5 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {detailedItems.map((item) => {
                  const unitPrice = getFinalPrice(item);
                  return (
                    <tr key={item.id} className="transition hover:bg-white/[0.02]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="h-12 w-20 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{item.title}</p>
                            <p className="text-xs text-zinc-400">{item.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-zinc-300 tabular-nums">
                        {formatRp(unitPrice)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian px-2.5 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Kurangi jumlah"
                            className="text-zinc-400 hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[1.25rem] text-center font-mono text-xs font-bold text-white tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Tambah jumlah"
                            className="text-zinc-400 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs font-bold text-white tabular-nums">
                        {formatRp(unitPrice * item.qty)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onRemoveFromBag(item.id)}
                          aria-label={`Hapus ${item.title}`}
                          className="rounded-lg p-2 text-zinc-400 transition hover:bg-rose-500/15 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-white/[0.08] bg-panel p-6 lg:col-span-4">
          <h2 className="font-display text-2xl font-bold text-white">Order Summary</h2>

          <div className="mt-5 space-y-3 border-b border-white/[0.08] pb-5 text-sm">
            <div className="flex justify-between text-zinc-400">
              <span>Original Price</span>
              <span className="font-mono tabular-nums">{formatRp(originalTotal)}</span>
            </div>
            <div className="flex justify-between text-cglight">
              <span>Discount Savings</span>
              <span className="font-mono tabular-nums">-{formatRp(totalSavings)}</span>
            </div>
          </div>

          <div className="mt-5 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-zinc-200">Total Payment</span>
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {formatRp(finalTotal)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="mt-6 w-full rounded-full bg-cgpurple py-3.5 text-sm font-bold text-white shadow-lg shadow-cgpurple/30 transition hover:bg-cglight"
          >
            Check Out Now
          </button>
        </div>
      </div>
    </div>
  );
}
