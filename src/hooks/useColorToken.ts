import { useCSSVariable } from 'uniwind';

/**
 * Reads a color from the @theme block in global.css (e.g. '--color-muted').
 * Needed for props that cannot take className, like Lucide icon colors.
 */
export function useColorToken(
  token: `--color-${string}`,
  fallback: string,
): string {
  const value = useCSSVariable(token);
  return typeof value === 'string' ? value : fallback;
}
