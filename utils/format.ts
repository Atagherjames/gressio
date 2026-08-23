export function fmtTime(secs: number): string {
  if (!isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const formatViews = (views: number, dateStr: string) => {
  const v = views || 0;
  const viewStr = v >= 1000 ? `${(v / 1000).toFixed(1)}K views` : `${v} views`;

  const days = Math.floor((new Date().getTime() - new Date(dateStr).getTime()) / (1000 * 3600 * 24));
  let timeStr = `${days} days ago`;
  if (days === 0) timeStr = 'Today';
  else if (days >= 365) timeStr = `${Math.floor(days / 365)} years ago`;
  else if (days >= 30) timeStr = `${Math.floor(days / 30)} months ago`;
  else if (days >= 7) timeStr = `${Math.floor(days / 7)} weeks ago`;

  return `${viewStr} . ${timeStr}`;
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
};