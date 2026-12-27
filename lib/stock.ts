type Size = { size: string; stock: number };
export type Stock = { stock: number; variants: Size[] };

// Orders change stock while the admin form is open. A number the admin did not
// edit keeps today's database value, so saving cannot undo those orders.
export function keepLiveStock(typed: Stock, loaded: Stock, live: Stock): Stock {
  const variants = typed.variants.map((v) => {
    const before = loaded.variants.find((x) => x.size === v.size);
    const now = live.variants.find((x) => x.size === v.size);
    return before && now && before.stock === v.stock ? { ...v, stock: now.stock } : v;
  });
  const stock = variants.length
    ? variants.reduce((sum, v) => sum + v.stock, 0)
    : typed.stock === loaded.stock ? live.stock : typed.stock;
  return { stock, variants };
}
