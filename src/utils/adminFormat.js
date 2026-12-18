export function formatAdminTimestamp(isoValue) {
  if (!isoValue) return '—';
  const date = new Date(isoValue);
  if (!Number.isFinite(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function formatJwtExpiry(expSeconds) {
  if (!expSeconds || !Number.isFinite(Number(expSeconds))) return null;
  const date = new Date(Number(expSeconds) * 1000);
  if (!Number.isFinite(date.getTime())) return null;
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
