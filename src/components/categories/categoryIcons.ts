import {
  BookOpen,
  Briefcase,
  Dumbbell,
  LucideIcon,
  Star,
} from 'lucide-react-native';

const ICONS: Record<string, LucideIcon> = {
  'briefcase': Briefcase,
  'book-open': BookOpen,
  'dumbbell': Dumbbell,
  'star': Star,
};

export function getCategoryIcon(key: string): LucideIcon {
  return ICONS[key] ?? Star;
}
