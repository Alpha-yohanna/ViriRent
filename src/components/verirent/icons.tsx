import Svg, { Circle, Path } from 'react-native-svg';

type IconProps = { size?: number; color?: string };

export function SearchIcon({ size = 17, color = '#93A099' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Circle cx={9} cy={9} r={5.6} stroke={color} strokeWidth={1.6} />
      <Path d="M13.4 13.4L17 17" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

export function FilterIcon({ size = 16, color = '#F2C230' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M3 6h14M6 10h8M8.5 14h3" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function HeartIcon({ size = 15, filled = false, color = '#0E4D3A' }: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill={filled ? color : 'none'}>
      <Path
        d="M10 17S3.5 12.8 3.5 8.4A3.6 3.6 0 0110 6.3a3.6 3.6 0 016.5 2.1C16.5 12.8 10 17 10 17z"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BellIcon({ size = 18, color = '#12211C' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M5.2 8.4a4.8 4.8 0 019.6 0v3l1.2 2.2H4l1.2-2.2v-3z" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M8.2 16.2a1.9 1.9 0 003.6 0" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export function BackIcon({ size = 15, color = '#12211C' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M12.5 4L6 10l6.5 6" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CheckIcon({ size = 10, color = '#fff' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M4 10.5l4 4 8-9" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function TabHomeIcon({ size = 20, color = '#A6B2AC' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M3 8.4L10 3l7 5.4V16a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V8.4z" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
    </Svg>
  );
}

export function TabExploreIcon({ size = 20, color = '#A6B2AC' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Circle cx={9} cy={9} r={5.6} stroke={color} strokeWidth={1.6} />
      <Path d="M13.4 13.4L17 17" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

export function TabSavedIcon({ size = 20, color = '#A6B2AC' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path d="M5 3.6h10v13.2l-5-3.4-5 3.4V3.6z" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
    </Svg>
  );
}

export function TabMessagesIcon({ size = 20, color = '#A6B2AC' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d="M3.4 5.2a1.6 1.6 0 011.6-1.6h10a1.6 1.6 0 011.6 1.6v7a1.6 1.6 0 01-1.6 1.6H8l-4.6 3v-3z"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function TabProfileIcon({ size = 20, color = '#A6B2AC' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Circle cx={10} cy={7} r={3.2} stroke={color} strokeWidth={1.6} />
      <Path d="M4.2 16.6c.8-3 3-4.4 5.8-4.4s5 1.4 5.8 4.4" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}
