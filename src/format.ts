import type { HassState } from './types';

const BYTES: Record<string, number> = {
  B: 1,
  kB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12,
  KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4,
};

export function num(st: HassState | undefined): number | undefined {
  if (!st) return undefined;
  const n = parseFloat(st.state);
  return Number.isFinite(n) ? n : undefined;
}

/** Sensor value converted to bytes, using the unit the sensor reports. */
export function bytes(st: HassState | undefined): number | undefined {
  const n = num(st);
  if (n === undefined) return undefined;
  return n * (BYTES[st!.attributes.unit_of_measurement] ?? 1);
}

export function fmtBytes(b: number, digits = 1): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (b >= 1024 && i < units.length - 1) {
    b /= 1024;
    i++;
  }
  return `${i === 0 ? Math.round(b) : b.toFixed(digits)} ${units[i]}`;
}

export function fmtPct(n: number | undefined): string {
  return n === undefined ? '-' : `${Math.round(n)}%`;
}

export function fmtUptime(since: string | undefined, now = Date.now()): string {
  if (!since) return '-';
  const t = Date.parse(since);
  if (Number.isNaN(t)) return '-';
  const s = Math.max(0, Math.floor((now - t) / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function fmtAgo(ts: string | undefined, lang: string, now = Date.now()): string {
  if (!ts) return '-';
  const t = Date.parse(ts);
  if (Number.isNaN(t)) return '-';
  const diff = (t - now) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const abs = Math.abs(diff);
  if (abs < 3600) return rtf.format(Math.round(diff / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
  return rtf.format(Math.round(diff / 86400), 'day');
}

/** "26 / 62 GB" when both share a unit, otherwise each with its own. */
export function fmtPair(used: number, max: number, digits = 0): string {
  const a = fmtBytes(used, digits).split(' ');
  const b = fmtBytes(max, digits).split(' ');
  return a[1] === b[1] ? `${a[0]} / ${b[0]} ${b[1]}` : `${a.join(' ')} / ${b.join(' ')}`;
}
