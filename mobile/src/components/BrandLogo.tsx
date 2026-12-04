import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface BrandLogoProps {
  size?: number;
  variant?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 48, variant = 'dark' }) => {
  const bg = variant === 'dark' ? '#151C26' : '#FAF6F0';
  const strokeMain = variant === 'dark' ? '#D4A85F' : '#231A14';
  const strokeAccent = variant === 'dark' ? '#E5C07B' : '#8C5A2B';

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Rect width={64} height={64} rx={16} fill={bg} />
      <Path
        d="M14 23C14 20.8 15.8 19 18 19H46C48.2 19 50 20.8 50 23V43C50 45.2 48.2 47 46 47H18C15.8 47 14 45.2 14 43V23Z"
        stroke={strokeMain}
        strokeWidth={2.3}
      />
      <Path
        d="M15.5 22.5L32 34.5L48.5 22.5"
        stroke={strokeAccent}
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M32 12V23.5" stroke={strokeAccent} strokeWidth={2.1} strokeLinecap="round" />
      <Path
        d="M22.5 47C26.5 43.3 37.5 43.3 41.5 47"
        stroke={strokeAccent}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <Path
        d="M19.5 43.5C25 40.5 39 40.5 44.5 43.5"
        stroke={strokeMain}
        strokeWidth={1.4}
        strokeLinecap="round"
        opacity={0.72}
      />
    </Svg>
  );
};
