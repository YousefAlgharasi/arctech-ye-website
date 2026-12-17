import React from 'react';
import { colors } from '../design-system/tokens';

export interface ArcTechLogoSvgProps {
  /** 'light-bg' = navy + copper mark for ivory/white surfaces; 'dark-bg' = cream/copper mark for navy surfaces; 'monochrome-copper' = all copper + cream wordmark */
  variant?: 'light-bg' | 'dark-bg' | 'monochrome-copper';
  showWordmark?: boolean;
  height?: number;
  className?: string;
}

/**
 * Approved multi-segment geometric ARC Tech logo mark.
 * Faithful vector representation of the brand's segmented arc emblem + stacked "arc / tech" wordmark.
 */
export const ArcTechLogoSvg: React.FC<ArcTechLogoSvgProps> = ({
  variant = 'dark-bg',
  showWordmark = true,
  height = 40,
  className = '',
}) => {
  const primaryMarkColor =
    variant === 'light-bg'
      ? colors.navyBase
      : variant === 'monochrome-copper'
        ? colors.orangeCore
        : colors.textOnDark;

  const copperColor = colors.orangeCore;
  const wordmarkColor =
    variant === 'light-bg' ? colors.navyBase : colors.textOnDark;

  const viewBoxWidth = showWordmark ? 320 : 170;
  const aspectRatio = viewBoxWidth / 120;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${viewBoxWidth} 120`}
      height={height}
      width={Math.round(height * aspectRatio)}
      className={className}
      role="img"
      aria-label="ARC Tech Logo"
    >
      {/* Left curved C-arch */}
      <path
        d="M 52 95 C 24 95, 10 74, 10 52 C 10 26, 30 12, 54 12 C 74 12, 86 24, 90 42 C 91 47, 87 51, 82 51 L 68 51 C 63 51, 60 47, 58 43 C 55 37, 48 35, 42 38 C 35 41, 33 50, 35 58 C 37 66, 44 71, 52 71 C 57 71, 60 75, 60 80 L 60 87 C 60 92, 57 95, 52 95 Z"
        fill={primaryMarkColor}
      />

      {/* Center-top angled leaf/petal segment */}
      <path
        d="M 94 49 C 94 31, 106 16, 122 14 C 128 13, 132 18, 132 24 C 132 36, 123 49, 108 51 L 98 51 C 95 51, 94 50, 94 49 Z"
        fill={primaryMarkColor}
      />

      {/* Bottom-center copper arch pedestal */}
      <path
        d="M 65 104 L 65 76 C 65 65, 74 58, 86 58 L 106 58 C 118 58, 125 65, 125 76 L 125 104 Z"
        fill={copperColor}
      />

      {/* Right vertical bracket arc */}
      <path
        d="M 138 14 C 148 14, 162 28, 162 58 C 162 88, 148 102, 138 102 C 132 102, 129 97, 131 91 C 134 83, 137 72, 137 58 C 137 44, 134 33, 131 25 C 129 19, 132 14, 138 14 Z"
        fill={primaryMarkColor}
      />

      {/* Stacked wordmark: arc / tech */}
      {showWordmark && (
        <g
          fill={wordmarkColor}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            letterSpacing: '-0.04em',
          }}
        >
          <text x="184" y="54" fontSize="48">
            arc
          </text>
          <text x="184" y="98" fontSize="48">
            tech
          </text>
        </g>
      )}
    </svg>
  );
};
