export function formatRp(value) {
  return 'Rp ' + Math.round(Number(value) || 0).toLocaleString('id-ID');
}

export function getFinalPrice(game) {
  return Math.round(game.price * (1 - (game.discount || 0)));
}
