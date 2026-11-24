export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/** "Today • 10:00 AM" or "Wed • 10:00 AM" */
export function formatDueLabel(iso: string, now: Date = new Date()): string {
  const due = new Date(iso);
  const day = isSameDay(due, now)
    ? 'Today'
    : due.toLocaleDateString('en-US', { weekday: 'short' });
  return `${day} \u2022 ${formatTime(iso)}`;
}
