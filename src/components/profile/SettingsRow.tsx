import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Pressable, Switch, Text, View } from 'react-native';

import { useColorToken } from '../../hooks/useColorToken';
import { hapticLight, hapticSelection } from '../../utils/haptics';

type CommonProps = {
  icon: LucideIcon;
  label: string;
  isLast?: boolean;
};

type ToggleRowProps = CommonProps & {
  kind: 'toggle';
  value: boolean;
  onValueChange: (value: boolean) => void;
};

type LinkRowProps = CommonProps & {
  kind: 'link';
  onPress: () => void;
};

export function SettingsRow(props: ToggleRowProps | LinkRowProps) {
  const { icon: Icon, label, isLast } = props;
  const ink = useColorToken('--color-ink', '#0f172a');
  const muted = useColorToken('--color-muted', '#5b6270');
  const primary = useColorToken('--color-primary', '#4338ca');

  const rowClass = `min-h-[54px] flex-row items-center gap-3 px-4 ${
    isLast ? '' : 'border-b border-line'
  }`;

  const content = (
    <>
      <Icon size={20} color={ink} />
      <Text className='flex-1 text-[15px] font-medium text-ink'>{label}</Text>
    </>
  );

  if (props.kind === 'toggle') {
    return (
      <View className={rowClass}>
        {content}
        <Switch
          accessibilityLabel={label}
          value={props.value}
          onValueChange={(next) => {
            hapticSelection();
            props.onValueChange(next);
          }}
          trackColor={{ false: '#d1d5db', true: primary }}
          thumbColor='#ffffff'
        />
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={label}
      onPress={() => {
        hapticLight();
        props.onPress();
      }}
      className={`${rowClass} active:opacity-70`}
    >
      {content}
      <ChevronRight size={18} color={muted} />
    </Pressable>
  );
}
