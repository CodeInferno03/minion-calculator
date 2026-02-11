export function parseProfit(val) {
  if (!val) return null;

  const v = val.toUpperCase().trim();
  const num = parseFloat(v);

  if (Number.isNaN(num)) return null;
  if (v.endsWith("M")) return num * 1_000_000;
  if (v.endsWith("K")) return num * 1_000;

  return num;
}

export function formatNum(num) {
  if (num > 999999) {
    return `${(num / 1000000).toFixed(2)}M`;
  } else if (num > 999) {
    return `${(num / 1000).toFixed(2)}K`;
  } else {
    return `${num?.toFixed(2)}`;
  }
}
