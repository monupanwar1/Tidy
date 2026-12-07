import { Pressable, ScrollView, Text } from 'react-native';
import { hapticSelection } from '../../utils/haptics';

type ChipOption = { key: string; label: string };

type ChipGroupProps = {
  options: ChipOption[];
  value: string | undefined;
  onChange: (key: string) => void;
  disabled?: boolean;
  horizontal?: boolean;
};

/** Pill chips: soft indigo fill when selected, plain border when not. */
export function ChipGroup({
  options,
  value,
  onChange,
  disabled,
  horizontal = false,
}: ChipGroupProps) {
  const content = options.map((o) => {
    const selected = o.key === value;
    return (
      <Pressable
        key={o.key}
        accessibilityRole='button'
        accessibilityState={{ selected, disabled: Boolean(disabled) }}
        disabled={disabled}
        onPress={() => {
          hapticSelection();
          onChange(o.key);
        }}
        className={`min-h-10 items-center justify-center rounded-full border px-4 active:opacity-80 ${
          selected
            ? 'border-primary bg-primary-soft'
            : 'border-line bg-card'
        }`}
      >
        <Text
          className={`text-sm font-semibold ${
            selected ? 'text-primary-text' : 'text-ink'
          }`}
        >
          {o.label}
        </Text>
      </Pressable>
    );
  });

  if (horizontal) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
        className={disabled ? 'opacity-40' : ''}
      >
        {content}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      horizontal={false}
      scrollEnabled={false}
      contentContainerStyle={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
      }}
      className={disabled ? 'opacity-40' : ''}
    >
      {content}
    </ScrollView>
  );
}
