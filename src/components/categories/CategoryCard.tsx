import { Pressable, Text, View } from 'react-native';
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
      className='w-[48%] flex-row items-center gap-3 rounded-[16px] border border-line bg-card p-3.5 active:opacity-75'
    >
      <View
        className={`h-9 w-9 items-center justify-center rounded-xl ${style.tint}`}
      >
        <Icon
          icon={getCategoryIcon(category.icon)}
          size={18}
          color={style.cssVar}
        />
      </View>
      <View className='flex-1'>
        <Text className='text-sm font-bold text-ink' numberOfLines={1}>
          {category.name}
        </Text>
        <Text className='text-xs text-muted'>{label}</Text>
      </View>
    </Pressable>
  );
}
