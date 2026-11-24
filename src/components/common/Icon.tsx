import { LucideIcon } from 'lucide-react-native';
import { useCSSVariable } from 'uniwind';

type Props = {
  icon: LucideIcon;
  size?: number;
  strokeWidth?: number;
  /** A theme token from global.css ('--color-ink') or a plain color ('white'). */
  color: string;
};

/**
 * Lucide icons take a `color` prop, not a className.
 * This resolves a global.css token so icons stay on the same palette as the rest of the UI.
 */
export function Icon({
  icon: Glyph,
  size = 24,
  strokeWidth = 2,
  color,
}: Props) {
  const resolved = useCSSVariable(
    color.startsWith('--') ? color : '--color-ink',
  );
  const finalColor = color.startsWith('--')
    ? typeof resolved === 'string'
      ? resolved
      : undefined
    : color;

  return <Glyph size={size} strokeWidth={strokeWidth} color={finalColor} />;
}
