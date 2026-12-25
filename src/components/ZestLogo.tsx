import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Path, Circle, Line } from 'react-native-svg';

interface ZestLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmarkSize?: number;
  color?: string;
}

export function ZestIcon({ size = 28, color = '#111111' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 44" fill="none">
      {/* Outer citrus-pin contour */}
      <Path
        d="M20 3C11.16 3 4 10.16 4 19C4 28.5 14.2 37.6 18.4 40.9C19.35 41.65 20.65 41.65 21.6 40.9C25.8 37.6 36 28.5 36 19C36 10.16 28.84 3 20 3Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Top stem / leaf notch */}
      <Path
        d="M20 3C21.5 1 24.5 1.2 26 2.8"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Inner citrus wheel */}
      <Circle cx="20" cy="19" r="9.5" stroke={color} strokeWidth="2.2" />
      <Line x1="20" y1="9.5" x2="20" y2="28.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Line x1="10.5" y1="19" x2="29.5" y2="19" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Line x1="13.3" y1="12.3" x2="26.7" y2="25.7" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Line x1="26.7" y1="12.3" x2="13.3" y2="25.7" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="20" cy="19" r="2.2" fill={color} />
    </Svg>
  );
}

export function ZestLogo({
  size = 28,
  showWordmark = true,
  wordmarkSize = 24,
  color = '#111111',
}: ZestLogoProps) {
  return (
    <View className="flex-row items-center gap-2">
      <ZestIcon size={size} color={color} />
      {showWordmark && (
        <Text
          style={{ fontSize: wordmarkSize, color, letterSpacing: -0.8 }}
          className="font-extrabold">
          zest
        </Text>
      )}
    </View>
  );
}
