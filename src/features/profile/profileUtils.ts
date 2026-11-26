export const MAX_NAME_LENGTH = 30;

/** Trims and collapses repeated spaces. Returns '' when there is nothing left. */
export function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, MAX_NAME_LENGTH);
}

/** First letter of the name for the avatar. Array.from keeps emoji and accents in one piece. */
export function getInitial(name: string): string {
  const first = Array.from(name.trim())[0];
  return first ? first.toLocaleUpperCase() : '?';
}
