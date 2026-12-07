import { useState, type ReactNode } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { useColorToken } from '@/hooks/useColorToken';

type InputProps = Omit<TextInputProps, 'className'> & {
  error?: string | null;
  leftIcon?: ReactNode;
  containerClassName?: string;
};

/** Standardized single-line input: height 52, radius 14, indigo focus border, red error below. */
export function Input({
  error,
  leftIcon,
  containerClassName = '',
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const placeholderColor = useColorToken('--color-placeholder', '#9994AA');

  const borderClass = error
    ? 'border-danger-text'
    : focused
      ? 'border-primary'
      : 'border-line';

  return (
    <View className='gap-1.5'>
      <View
        className={`min-h-[52px] flex-row items-center gap-3 rounded-[14px] border bg-card px-3.5 ${borderClass} ${containerClassName}`}
      >
        {leftIcon}
        <TextInput
          placeholderTextColor={placeholderColor}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className='flex-1 py-3 text-[15px] text-ink'
          {...rest}
        />
      </View>
      {error ? (
        <Text
          accessibilityLiveRegion='polite'
          className='text-xs font-medium text-danger-text'
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
