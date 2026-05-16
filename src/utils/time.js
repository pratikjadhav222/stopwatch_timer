export function pad(n) {
  return String(n).padStart(2, '0');
}

export function formatTime(ms) {
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`;
  return `${pad(m)}:${pad(s)}`;
}

export function formatCs(ms) {
  return `.${pad(Math.floor((ms % 1000) / 10))}`;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, Number(val) || 0));
}
