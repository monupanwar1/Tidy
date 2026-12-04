import { useColorScheme, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export default function PatternBackground() {
  const { width, height } = useWindowDimensions();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const patternColor = isDark ? '#9B8AFF' : '#8B7AE8';

  // Keep the dot pattern subtle and concentrated near the top.
  const dots = [];

  for (let x = 12; x < width; x += 24) {
    for (let y = 12; y < Math.min(height, 340); y += 24) {
      dots.push({ x, y });
    }
  }

  // Nested curved lines create a topographic effect.
  const contours = Array.from({ length: 7 }, (_, index) => {
    const offset = index * 24;

    return `
      M ${width * 1.15 - offset} ${-100 + offset}
      C ${width * 0.9 - offset} ${height * 0.05 + offset},
        ${width * 0.45 - offset} ${height * 0.02 + offset},
        ${width * 0.7 - offset} ${height * 0.38 + offset}
    `;
  });

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
      }}
      pointerEvents='none'
    >
      {dots.map((dot, index) => (
        <Circle
          key={index}
          cx={dot.x}
          cy={dot.y}
          r={1}
          fill={patternColor}
          opacity={isDark ? 0.2 : 0.14}
        />
      ))}

      {contours.map((path, index) => (
        <Path
          key={index}
          d={path}
          fill='none'
          stroke={patternColor}
          strokeWidth={1}
          opacity={isDark ? 0.16 : 0.12}
        />
      ))}
    </Svg>
  );
}
