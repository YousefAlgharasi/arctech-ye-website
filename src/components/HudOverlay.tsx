import React from 'react';
import { Languages, Volume2, VolumeX } from 'lucide-react';
import { colors, typography } from '../design-system/tokens';
import { siteContent } from '../content/siteContent';
import type { Language, StationId } from '../content/siteContent';
import { ArcTechLogoSvg } from './ArcTechLogoSvg';

interface HudOverlayProps {
  onSelectStation: (id: StationId) => void;
  language: Language;
  onToggleLanguage: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const HudOverlay: React.FC<HudOverlayProps> = ({
  onSelectStation,
  language,
  onToggleLanguage,
  isMuted,
  onToggleMute,
}) => {
  const isRtl = language === 'ar';

  const pillBg = 'rgba(7, 11, 18, 0.84)';
  const border = 'rgba(167, 182, 200, 0.14)';
  const textPrimary = '#EAE6DF';
  const textSecondary = '#9AA8BA';

  return (
    <header
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed',
        top: 16,
        left: 24,
        right: 24,
        zIndex: 25,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        pointerEvents: 'none',
        fontFamily: isRtl ? typography.arabicFont : typography.latinFont,
        letterSpacing: isRtl ? 0 : undefined,
      }}
    >
      {/* Top-Left Brand Logo Pill */}
      <button
        type="button"
        onClick={() => onSelectStation('hub')}
        style={{
          pointerEvents: 'auto',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 16px',
          borderRadius: 16,
          background: pillBg,
          border: `1px solid ${border}`,
          backdropFilter: 'blur(14px)',
          cursor: 'pointer',
          boxShadow: '0 8px 28px rgba(0, 0, 0, 0.35)',
        }}
      >
        <ArcTechLogoSvg variant="dark-bg" height={30} />
        <span
          dir="ltr"
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: colors.orangeCore,
            fontFamily: typography.latinFont,
            borderLeft: `1px solid ${border}`,
            paddingLeft: 10,
          }}
        >
          {siteContent.brand.handle}
        </span>
      </button>

      {/* Top-Right Controls (Sound + AR/EN) */}
      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <button
          type="button"
          onClick={onToggleMute}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 12,
            background: pillBg,
            border: `1px solid ${border}`,
            color: textPrimary,
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
            backdropFilter: 'blur(14px)',
          }}
        >
          {isMuted ? (
            <VolumeX size={15} color={textSecondary} />
          ) : (
            <Volume2 size={15} color={colors.orangeCore} />
          )}
          <span>
            {isMuted
              ? siteContent.hud.soundOff[language]
              : siteContent.hud.soundOn[language]}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleLanguage}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 12,
            background: pillBg,
            border: `1px solid ${border}`,
            color: textPrimary,
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
            backdropFilter: 'blur(14px)',
            fontFamily: isRtl ? typography.latinFont : typography.arabicFont,
          }}
        >
          <Languages size={15} color={colors.orangeCore} />
          <span>{language === 'en' ? 'العربية' : 'EN'}</span>
        </button>
      </div>
    </header>
  );
};
