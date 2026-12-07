import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

type Props = { percent: number; size?: number; strokeWidth?: number };

export function ProgressRing({ percent, size = 72, strokeWidth = 7 }: Props) {
  const primary = useCSSVariable('--color-primary');
  const stroke = typeof primary === 'string' ? primary : '#5B4BDB';

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(percent, 0), 100);
  const center = size / 2;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={stroke}
          strokeOpacity={0.15}
          strokeWidth={strokeWidth}
          fill='none'
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill='none'
          strokeLinecap='round'
          strokeDasharray={`${circumference}`}
          strokeDashoffset={circumference * (1 - clamped / 100)}
          rotation={-90}
          origin={`${center}, ${center}`}
        />
      </Svg>
      <View
        style={StyleSheet.absoluteFill}
        className='items-center justify-center'
      >
        <Text className='text-base font-bold text-ink'>{clamped}%</Text>
      </View>
    </View>
  );
}
