import { Pressable, Text } from 'react-native';
import { Category } from '../../types';
import { hapticLight } from '../../utils/haptics';
import { Icon } from '../common/Icon';
import { getCategoryIcon } from './categoryIcons';
import { getCategoryStyle } from './categoryStyles';

type Props = { category: Category; count: number; onPress?: () => void };

export function CategoryCard({ category, count, onPress }: Props) {
  const style = getCategoryStyle(category.color);
  const label = `${count} ${count === 1 ? 'task' : 'tasks'}`;

  return (
    <Pressable
      onPress={() => {
        hapticLight();
        onPress?.();
      }}
      accessibilityRole='button'
      accessibilityLabel={`${category.name}, ${label}`}
      className={`w-[48%] gap-0.5 rounded-2xl p-3.5 active:opacity-80 ${style.tint}`}
    >
      <Icon
        icon={getCategoryIcon(category.icon)}
        size={26}
        color={style.cssVar}
      />
      <Text className='mt-2 text-[15px] font-bold text-ink'>
        {category.name}
      </Text>
      <Text className='text-xs font-medium text-muted'>{label}</Text>
    </Pressable>
  );
}
