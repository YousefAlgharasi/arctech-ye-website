import React, { useEffect, useState } from 'react';
import { Languages, Volume2 } from 'lucide-react';
import { colors, typography } from '../design-system/tokens';
import { siteContent } from '../content/siteContent';
import type { Language } from '../content/siteContent';
import { ArcTechLogoSvg } from './ArcTechLogoSvg';

interface LoadingScreenProps {
  language: Language;
  onToggleLanguage: () => void;
  onEnter: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  language,
  onToggleLanguage,
  onEnter,
}) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  const isRtl = language === 'ar';
  const logs = siteContent.preloader.logs;

  useEffect(() => {
    const start = performance.now();
    const duration = 1700;

    let frameId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleEnterClick = () => {
    if (!ready || exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 380);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && ready && !exiting) {
        handleEnterClick();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const visibleLogCount = Math.max(
    1,
    Math.min(logs.length, Math.ceil((progress / 100) * logs.length))
  );

  // Build ASCII progress bar: [████████████░░░░] 75%
  const totalBlocks = 24;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);
  const asciiBar = `${'█'.repeat(filledBlocks)}${'░'.repeat(totalBlocks - filledBlocks)}`;

  return (
    <div
      dir="ltr"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: '#070B12',
        color: '#EAE6DF',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(24px, 5vw, 56px)',
        transition: 'opacity 380ms ease',
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      {/* Top Bar: Logo left, Language toggle right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(167, 182, 200, 0.14)',
          paddingBottom: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ArcTechLogoSvg variant="dark-bg" height={34} />
          <span style={{ fontSize: 12.5, color: '#9AA8BA' }}>
            {siteContent.preloader.subtitle[language]}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleLanguage}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 4,
            background: '#101C2D',
            border: '1px solid rgba(167, 182, 200, 0.2)',
            color: '#EAE6DF',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: isRtl ? typography.latinFont : typography.arabicFont,
          }}
        >
          <Languages size={14} color={colors.orangeCore} />
          <span>{language === 'en' ? 'العربية' : 'EN'}</span>
        </button>
      </div>

      {/* Main Left-Aligned CMD Output */}
      <div
        style={{
          maxWidth: 760,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontSize: 'clamp(12.5px, 1.4vw, 14.5px)',
          lineHeight: 1.7,
        }}
      >
        {logs.slice(0, visibleLogCount).map((line, idx) => {
          const isCommand = idx === 0;
          const isReadyLine = idx === logs.length - 1 && ready;
          return (
            <div
              key={line}
              style={{
                color: isReadyLine
                  ? colors.orangeBright
                  : isCommand
                    ? '#EAE6DF'
                    : '#9AA8BA',
                fontWeight: isCommand || isReadyLine ? 700 : 400,
              }}
            >
              {line}
            </div>
          );
        })}

        {/* ASCII Progress Line */}
        <div style={{ marginTop: 12, color: colors.orangeCore, fontWeight: 700 }}>
          <span>LOADING [{asciiBar}] {progress}%</span>
        </div>

        {/* Interactive CMD Prompt Launch */}
        <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleEnterClick}
            disabled={!ready}
            style={{
              padding: '10px 20px',
              borderRadius: 4,
              border: `1px solid ${ready ? colors.orangeCore : 'rgba(167, 182, 200, 0.2)'}`,
              background: ready ? colors.orangeCore : '#101C2D',
              color: ready ? '#070B12' : '#516075',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 800,
              cursor: ready ? 'pointer' : 'not-allowed',
              transition: 'all 180ms ease',
            }}
          >
            {siteContent.preloader.enterButton[language]}
          </button>

          {ready && (
            <span
              style={{
                display: 'inline-block',
                width: 9,
                height: 18,
                background: colors.orangeBright,
                animation: 'cmdBlink 1s step-end infinite',
              }}
            />
          )}
        </div>
      </div>

      {/* Bottom Status Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(167, 182, 200, 0.14)',
          paddingTop: 16,
          fontSize: 12,
          color: '#9AA8BA',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Volume2 size={14} color={colors.orangeCore} />
          <span>{siteContent.preloader.audioHint[language]}</span>
        </div>
        <span>{siteContent.brand.handle} • {siteContent.brand.location[language]}</span>
      </div>
    </div>
  );
};
