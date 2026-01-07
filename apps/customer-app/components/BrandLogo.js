import React from 'react';
import Svg, { Path, Rect, Text as SvgText, Line } from 'react-native-svg';

const NikeLogo = ({ size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 128 64">
    <Path
      d="M6 36c10 8 21 13 32 15 27-23 52-39 82-49-30 17-55 38-76 60C23 60 13 52 6 40z"
      fill={color}
    />
  </Svg>
);

const AdidasLogo = ({ size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 120 60">
    <Path d="M15 52h18L52 15l-14-9z" fill={color} />
    <Path d="M46 52h18l18-37-14-9z" fill={color} />
    <Path d="M77 52h18l18-37-14-9z" fill={color} />
  </Svg>
);

const ZaraLogo = ({ size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 120 60">
    <SvgText
      x="50%"
      y="55%"
      textAnchor="middle"
      fontSize="42"
      fontWeight="600"
      fill={color}
      fontFamily="Poppins"
    >
      ZARA
    </SvgText>
  </Svg>
);

const HMLogo = ({ size }) => (
  <Svg width={size} height={size} viewBox="0 0 120 60">
    <SvgText
      x="50%"
      y="55%"
      textAnchor="middle"
      fontSize="42"
      fontWeight="700"
      fill="#E50010"
      fontFamily="Poppins"
    >
      H&M
    </SvgText>
  </Svg>
);

const PumaLogo = ({ size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 150 80">
    <Path
      d="M20 60h90c10 0 15-6 20-13-12 2-20 3-30-12-10 5-24 6-40-4-12 18-23 19-40 18z"
      fill={color}
    />
  </Svg>
);

const LevisLogo = ({ size }) => (
  <Svg width={size} height={size} viewBox="0 0 140 70">
    <Rect x="10" y="15" width="120" height="40" rx="10" fill="#C51230" />
    <SvgText
      x="50%"
      y="50%"
      textAnchor="middle"
      fontSize="36"
      fontWeight="700"
      fill="#FFFFFF"
      fontFamily="Poppins"
    >
      LEVI'S
    </SvgText>
  </Svg>
);

const TommyLogo = ({ size }) => (
  <Svg width={size} height={size} viewBox="0 0 150 80">
    <Rect x="10" y="15" width="130" height="40" fill="#0A1A4F" />
    <Rect x="40" y="25" width="70" height="20" fill="#FFFFFF" />
    <Rect x="75" y="25" width="35" height="20" fill="#D90026" />
  </Svg>
);

const CKLogo = ({ size, color }) => (
  <Svg width={size} height={size} viewBox="0 0 120 60">
    <SvgText
      x="40%"
      y="55%"
      textAnchor="middle"
      fontSize="46"
      fontWeight="500"
      fill={color}
      fontFamily="Poppins"
    >
      c
    </SvgText>
    <SvgText
      x="70%"
      y="55%"
      textAnchor="middle"
      fontSize="46"
      fontWeight="500"
      fill={color}
      fontFamily="Poppins"
    >
      k
    </SvgText>
  </Svg>
);

const DefaultLogo = ({ size, color, label }) => (
  <Svg width={size} height={size} viewBox="0 0 100 100">
    <Rect x="10" y="10" width="80" height="80" rx="20" fill="none" stroke={color} strokeWidth="4" />
    <SvgText
      x="50%"
      y="60%"
      textAnchor="middle"
      fontSize="40"
      fontWeight="600"
      fill={color}
      fontFamily="Poppins"
    >
      {label.charAt(0).toUpperCase()}
    </SvgText>
  </Svg>
);

export const BrandLogo = ({ brand, size = 56, theme = 'light' }) => {
  const normalized = brand.toLowerCase();
  const primary = theme === 'dark' ? '#FFFFFF' : '#111111';

  switch (normalized) {
    case 'nike':
      return <NikeLogo size={size} color={primary} />;
    case 'adidas':
      return <AdidasLogo size={size} color={primary} />;
    case 'zara':
      return <ZaraLogo size={size} color={primary} />;
    case 'h&m':
    case 'hm':
      return <HMLogo size={size} />;
    case 'puma':
      return <PumaLogo size={size} color={primary} />;
    case 'levis':
    case "levi's":
      return <LevisLogo size={size} />;
    case 'tommy hilfiger':
    case 'tommy hil...':
      return <TommyLogo size={size} />;
    case 'calvin klein':
      return <CKLogo size={size} color={primary} />;
    default:
      return <DefaultLogo size={size} color={primary} label={brand} />;
  }
};

