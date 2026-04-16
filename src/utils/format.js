export function fmtDollars(n, compact = false) {
  if (n == null) return '—';
  if (compact) {
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`;
    return `$${n}`;
  }
  return `$${n.toLocaleString()}`;
}

export function fmtPct(n) {
  if (n == null) return '—';
  return `${n.toFixed(1)}%`;
}

export function fmtFollowers(n) {
  if (!n) return '—';
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return `${n}`;
}
