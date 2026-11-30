import { Pressable, Text, View } from 'react-native';
import { hapticSelection } from '../../utils/haptics';

type ChipOption = { key: string; label: string };

type ChipGroupProps = {
  options: ChipOption[];
  value: string | undefined;
  onChange: (key: string) => void;
  disabled?: boolean;
};

/** Single-choice chips. Tapping the chosen one again is handled by the caller. */
export function ChipGroup({
  options,
  value,
  onChange,
  disabled,
}: ChipGroupProps) {
  return (
    <View
      className={`flex-row flex-wrap gap-2 ${disabled ? 'opacity-50' : ''}`}
    >
      {options.map((o) => {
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
            className={`min-h-11 items-center justify-center rounded-full border px-4 active:opacity-80 ${
              selected ? 'border-primary bg-primary' : 'border-line bg-card'
            }`}
          >
            <Text
              className={`text-sm font-semibold ${selected ? 'text-white' : 'text-ink'}`}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
