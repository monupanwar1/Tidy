import { View } from 'react-native';
import type { CategorySummary } from '../../types';
import { CategoryCard } from './CategoryCard';

type Props = {
  items: CategorySummary[];
  onCategoryPress?: (categoryId: string) => void;
};

export function CategoryGrid({ items, onCategoryPress }: Props) {
  return (
    <View className='flex-row flex-wrap justify-between gap-y-3'>
      {items.map(({ category, count }) => (
        <CategoryCard
          key={category.id}
          category={category}
          count={count}
          onPress={() => onCategoryPress?.(category.id)}
        />
      ))}
    </View>
  );
}
