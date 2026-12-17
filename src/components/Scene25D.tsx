import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Languages,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { colors, typography } from '../design-system/tokens';
import { siteContent } from '../content/siteContent';
import type { Language, StationId } from '../content/siteContent';
import { ArcTechLogoSvg } from './ArcTechLogoSvg';

interface Scene25DProps {
  activeStation: StationId;
  hasOpenedWebsiteOnce: boolean;
  lastWebsiteSection: Exclude<StationId, 'hub'>;
  onSelectStation: (id: StationId) => void;
  language: Language;
  onToggleLanguage: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

const InstagramSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Strict 60-30-10 Dark Control Deck Palette (Zero White)
const deckTheme = {
  obsidian60: '#070B12',
  navy30: '#101C2D',
  navyElevated: '#172940',
  copper10: colors.orangeCore,
  copperGlow: colors.orangeBright,
  textPrimary: '#EAE6DF',
  textSecondary: '#9AA8BA',
  border: 'rgba(214, 106, 60, 0.24)',
  borderSubtle: 'rgba(167, 182, 200, 0.14)',
};

const WEBSITE_TABS: Exclude<StationId, 'hub'>[] = [
  'services',
  'products',
  'work',
  'tech',
  'team',
  'contact',
];

export const Scene25D: React.FC<Scene25DProps> = ({
  activeStation,
  hasOpenedWebsiteOnce,
  lastWebsiteSection,
  onSelectStation,
  language,
  onToggleLanguage,
  isMuted,
  onToggleMute,
}) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [serviceIdx, setServiceIdx] = useState(0);
  const [projectIdx, setProjectIdx] = useState(0);
  const [selectedScope, setSelectedScope] = useState(0);

  const isRtl = language === 'ar';
  const isInWebsite = activeStation !== 'hub';
  const currentSection = isInWebsite ? activeStation : lastWebsiteSection;

  const scale = isInWebsite ? 1.75 : 1.02;
  const panYPercent = isInWebsite ? 1.5 : 0;
  const tiltX = isInWebsite ? 0 : -mouse.y * 1.8;
  const tiltY = isInWebsite ? 0 : mouse.x * 2.4;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isInWebsite) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x: nx, y: ny });
  };

  const svc = siteContent.servicesList[serviceIdx] ?? siteContent.servicesList[0];
  const proj = siteContent.projectsList[projectIdx] ?? siteContent.projectsList[0];

  const renderWebsiteUI = (isPreview: boolean) => (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{
        width: '100%',
        height: '100%',
        background: `linear-gradient(180deg, ${deckTheme.obsidian60} 0%, #0B1422 100%)`,
        color: deckTheme.textPrimary,
        fontFamily: isRtl ? typography.arabicFont : typography.latinFont,
        letterSpacing: isRtl ? 0 : undefined,
        display: 'flex',
        flexDirection: 'column',
        overflowY: isPreview ? 'hidden' : 'auto',
      }}
    >
      {/* Website Navbar */}
      <header
        style={{
          width: '100%',
          padding: '14px 28px',
          background: 'rgba(16, 28, 45, 0.92)',
          borderBottom: `1px solid ${deckTheme.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          position: 'sticky',
          top: 0,
          zIndex: 10,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ArcTechLogoSvg variant="dark-bg" height={26} />
          <span
            dir="ltr"
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: deckTheme.copperGlow,
              fontFamily: typography.latinFont,
            }}
          >
            {siteContent.brand.handle}
          </span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {WEBSITE_TABS.map((tab) => {
            const active = currentSection === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectStation(tab)}
                style={{
                  padding: '7px 15px',
                  borderRadius: 9,
                  border: 'none',
                  background: active ? deckTheme.copper10 : 'transparent',
                  color: active ? '#070B12' : deckTheme.textPrimary,
                  fontSize: 13.5,
                  fontWeight: active ? 800 : 600,
                  cursor: 'pointer',
                }}
              >
                {siteContent.stations[tab].navLabel[language]}
              </button>
            );
          })}
        </nav>

        {/* Top-Right Utilities + X Close Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label="Toggle Sound"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 11px',
              borderRadius: 9,
              border: `1px solid ${deckTheme.borderSubtle}`,
              background: deckTheme.obsidian60,
              color: deckTheme.textPrimary,
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {isMuted ? (
              <VolumeX size={15} color={deckTheme.textSecondary} />
            ) : (
              <Volume2 size={15} color={deckTheme.copper10} />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 11px',
              borderRadius: 9,
              border: `1px solid ${deckTheme.borderSubtle}`,
              background: deckTheme.obsidian60,
              color: deckTheme.textPrimary,
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: isRtl ? typography.latinFont : typography.arabicFont,
            }}
          >
            <Languages size={14} color={deckTheme.copper10} />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectStation('hub')}
            aria-label="Close to Room View"
            title="Close to Room View (Esc)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 34,
              borderRadius: 9,
              border: `1px solid ${deckTheme.border}`,
              background: 'rgba(214, 106, 60, 0.16)',
              color: deckTheme.copperGlow,
              cursor: 'pointer',
            }}
          >
            <X size={17} />
          </button>
        </div>
      </header>

      {/* Website Content */}
      <div
        style={{
          width: '100%',
          maxWidth: 1180,
          margin: '0 auto',
          padding: '32px 36px 52px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: currentSection === 'services' ? 'flex-start' : 'center',
        }}
      >
        {/* SERVICES (Altar.io-inspired Product Studio Landing) */}
        {currentSection === 'services' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {/* 1. Hero + Value Proposition */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 20,
                paddingBottom: 24,
                borderBottom: `1px solid ${deckTheme.borderSubtle}`,
              }}
            >
              <div style={{ maxWidth: 680 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
                  {siteContent.stations.hub.badge[language]} • {siteContent.brand.handle}
                </span>
                <h1 style={{ margin: '8px 0 12px', fontSize: 36, fontWeight: 800, lineHeight: 1.15 }}>
                  {siteContent.stations.hub.title[language]}
                </h1>
                <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.65, color: deckTheme.textSecondary }}>
                  {siteContent.stations.services.description[language]}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => onSelectStation('contact')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 18px',
                      borderRadius: 10,
                      border: 'none',
                      background: `linear-gradient(135deg, ${deckTheme.copper10}, ${deckTheme.copperGlow})`,
                      color: '#070B12',
                      fontSize: 13.5,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <span>{siteContent.stations.hub.secondaryCta[language]}</span>
                    {isRtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectStation('work')}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 10,
                      border: `1px solid ${deckTheme.borderSubtle}`,
                      background: deckTheme.navy30,
                      color: deckTheme.textPrimary,
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {siteContent.stations.work.navLabel[language]}
                  </button>
                </div>
              </div>

              {/* Quick Proof Metrics */}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {siteContent.teamPillars.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: deckTheme.navy30,
                      border: `1px solid ${deckTheme.borderSubtle}`,
                      minWidth: 120,
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 800, color: deckTheme.copperGlow, fontFamily: typography.latinFont }}>
                      {p.metric}
                    </div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: deckTheme.textSecondary, marginTop: 2 }}>
                      {p.title[language]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Core Services Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: deckTheme.copperGlow }}>
                    {siteContent.stations.services.badge[language]}
                  </span>
                  <h2 style={{ margin: '4px 0 0', fontSize: 24, fontWeight: 800 }}>
                    {siteContent.stations.services.title[language]}
                  </h2>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {siteContent.servicesList.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setServiceIdx(idx)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 9,
                        border: `1px solid ${serviceIdx === idx ? deckTheme.copper10 : deckTheme.borderSubtle}`,
                        background: serviceIdx === idx ? deckTheme.copper10 : deckTheme.navy30,
                        color: serviceIdx === idx ? '#070B12' : deckTheme.textPrimary,
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {item.code}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 24,
                  padding: 24,
                  borderRadius: 18,
                  background: deckTheme.navy30,
                  border: `1px solid ${deckTheme.borderSubtle}`,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <h3 style={{ margin: '0 0 8px', fontSize: 21, fontWeight: 800 }}>
                      {svc.title[language]}
                    </h3>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: deckTheme.textSecondary }}>
                      {svc.summary[language]}
                    </p>
                  </div>
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: 'rgba(214, 106, 60, 0.16)',
                      color: deckTheme.copperGlow,
                    }}
                  >
                    {svc.timeline[language]}
                  </span>
                </div>

                <div
                  style={{
                    padding: 18,
                    borderRadius: 14,
                    background: deckTheme.obsidian60,
                    border: `1px solid ${deckTheme.borderSubtle}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  {svc.deliverables[language].map((d) => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 14, fontWeight: 600 }}>
                      <CheckCircle2 size={15} color={deckTheme.copper10} />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Engagement Models (How Clients Work With Us) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
                {language === 'en' ? 'Engagement Models' : 'باقات التعاون والعمل'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                {siteContent.engagementModels.map((model, idx) => (
                  <div
                    key={model.id}
                    style={{
                      padding: 22,
                      borderRadius: 16,
                      background: deckTheme.navy30,
                      border: `1px solid ${idx === 1 ? deckTheme.border : deckTheme.borderSubtle}`,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 14,
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: 11,
                          fontWeight: 800,
                          color: idx === 1 ? deckTheme.copperGlow : deckTheme.textSecondary,
                          marginBottom: 8,
                        }}
                      >
                        {model.tag[language]}
                      </span>
                      <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 800 }}>
                        {model.title[language]}
                      </h3>
                      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: deckTheme.textSecondary }}>
                        {model.description[language]}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 7, paddingTop: 10, borderTop: `1px solid ${deckTheme.borderSubtle}` }}>
                      {model.highlights[language].map((h) => (
                        <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 600 }}>
                          <CheckCircle2 size={13} color={deckTheme.copper10} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. 4-Step Delivery Process */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
                {language === 'en' ? 'How We Build Your Product' : 'كيف نبني منتجك'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
                {siteContent.processSteps.map((step) => (
                  <div
                    key={step.step}
                    style={{
                      padding: 18,
                      borderRadius: 14,
                      background: deckTheme.navy30,
                      border: `1px solid ${deckTheme.borderSubtle}`,
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 800, color: deckTheme.copperGlow, fontFamily: typography.latinFont }}>
                      {step.step}
                    </span>
                    <h3 style={{ margin: '6px 0 6px', fontSize: 15.5, fontWeight: 800 }}>
                      {step.title[language]}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: deckTheme.textSecondary }}>
                      {step.description[language]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Tech Stack */}
            <div
              style={{
                padding: '18px 22px',
                borderRadius: 14,
                background: deckTheme.navy30,
                border: `1px solid ${deckTheme.borderSubtle}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: deckTheme.textSecondary }}>
                {language === 'en' ? 'Core Stack:' : 'التقنيات المعتمدة:'}
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {siteContent.techStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '5px 11px',
                      borderRadius: 8,
                      background: deckTheme.obsidian60,
                      border: `1px solid ${deckTheme.borderSubtle}`,
                      color: deckTheme.textPrimary,
                      fontFamily: typography.latinFont,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {currentSection === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
                {siteContent.stations.products.badge[language]}
              </span>
              <h1 style={{ margin: '6px 0 8px', fontSize: 32, fontWeight: 800 }}>
                {siteContent.stations.products.title[language]}
              </h1>
              <p style={{ margin: 0, fontSize: 14.5, color: deckTheme.textSecondary, maxWidth: 680 }}>
                {siteContent.stations.products.description[language]}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {siteContent.productsList.map((prod) => (
                <div
                  key={prod.id}
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    background: deckTheme.navy30,
                    border: `1px solid ${deckTheme.borderSubtle}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 800, color: deckTheme.copperGlow }}>
                      {prod.status[language]}
                    </span>
                    <h2 style={{ margin: '6px 0 8px', fontSize: 19, fontWeight: 800 }}>
                      {prod.title[language]}
                    </h2>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: deckTheme.textSecondary }}>
                      {prod.description[language]}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 10, borderTop: `1px solid ${deckTheme.borderSubtle}` }}>
                    {prod.features[language].map((feat) => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
                        <CheckCircle2 size={14} color={deckTheme.copper10} />
                        <span>{feat}</span>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => onSelectStation('contact')}
                      style={{
                        marginTop: 8,
                        padding: '9px 14px',
                        borderRadius: 10,
                        border: 'none',
                        background: deckTheme.copper10,
                        color: '#070B12',
                        fontSize: 12.5,
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      {siteContent.stations.hub.secondaryCta[language]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TECH */}
        {currentSection === 'tech' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
                {siteContent.stations.tech.badge[language]}
              </span>
              <h1 style={{ margin: '6px 0 8px', fontSize: 32, fontWeight: 800 }}>
                {siteContent.stations.tech.title[language]}
              </h1>
              <p style={{ margin: 0, fontSize: 14.5, color: deckTheme.textSecondary, maxWidth: 680 }}>
                {siteContent.stations.tech.description[language]}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {siteContent.techCategories.map((cat) => (
                <div
                  key={cat.id}
                  style={{
                    padding: 20,
                    borderRadius: 16,
                    background: deckTheme.navy30,
                    border: `1px solid ${deckTheme.borderSubtle}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: deckTheme.copperGlow }}>
                    {cat.title[language]}
                  </h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {cat.items.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          padding: '6px 11px',
                          borderRadius: 8,
                          background: deckTheme.obsidian60,
                          border: `1px solid ${deckTheme.borderSubtle}`,
                          color: deckTheme.textPrimary,
                          fontFamily: typography.latinFont,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SHOWCASE */}
        {currentSection === 'work' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
                  {siteContent.stations.work.badge[language]}
                </span>
                <h1 style={{ margin: '6px 0 0', fontSize: 32, fontWeight: 800 }}>
                  {siteContent.stations.work.title[language]}
                </h1>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {siteContent.projectsList.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProjectIdx(idx)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      border: `1px solid ${projectIdx === idx ? deckTheme.copper10 : deckTheme.borderSubtle}`,
                      background: projectIdx === idx ? deckTheme.copper10 : deckTheme.navy30,
                      color: projectIdx === idx ? '#070B12' : deckTheme.textPrimary,
                      fontSize: 13,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24,
                padding: 22,
                borderRadius: 18,
                background: deckTheme.navy30,
                border: `1px solid ${deckTheme.borderSubtle}`,
                alignItems: 'center',
              }}
            >
              <div style={{ borderRadius: 12, overflow: 'hidden', border: `1px solid ${deckTheme.borderSubtle}`, aspectRatio: '16 / 10' }}>
                <img
                  src="/assets/layers/v3-layer3-monitor.jpg"
                  alt={proj.title[language]}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
                  {proj.category[language]} • {proj.year}
                </span>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
                  {proj.title[language]}
                </h2>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: deckTheme.textSecondary }}>
                  {proj.description[language]}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        padding: '5px 11px',
                        borderRadius: 7,
                        background: 'rgba(214, 106, 60, 0.16)',
                        color: deckTheme.copperGlow,
                        fontFamily: typography.latinFont,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* THE TEAM */}
        {currentSection === 'team' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: deckTheme.copperGlow, fontSize: 12, fontWeight: 700 }}>
                <Sparkles size={14} />
                <span>{siteContent.stations.team.badge[language]}</span>
              </div>
              <h1 style={{ margin: '8px 0 8px', fontSize: 32, fontWeight: 800 }}>
                {siteContent.stations.team.title[language]}
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: deckTheme.textSecondary, maxWidth: 700 }}>
                {siteContent.stations.team.description[language]}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {siteContent.teamPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    background: deckTheme.navy30,
                    border: `1px solid ${deckTheme.borderSubtle}`,
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 20, color: deckTheme.copperGlow, fontFamily: typography.latinFont, marginBottom: 8 }}>
                    {pillar.metric}
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700 }}>
                    {pillar.title[language]}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: deckTheme.textSecondary }}>
                    {pillar.description[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT */}
        {currentSection === 'contact' && (
          <div
            style={{
              maxWidth: 580,
              margin: '0 auto',
              textAlign: 'center',
              padding: 34,
              borderRadius: 20,
              background: deckTheme.navy30,
              border: `1px solid ${deckTheme.borderSubtle}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: deckTheme.copperGlow }}>
              {siteContent.stations.contact.badge[language]}
            </span>
            <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800 }}>
              {siteContent.stations.contact.title[language]}
            </h1>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: deckTheme.textSecondary }}>
              {siteContent.stations.contact.description[language]}
            </p>

            {/* Quick Scope Selector */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
              {[
                { en: 'SaaS / Web App', ar: 'منصة ويب / SaaS' },
                { en: 'Mobile App', ar: 'تطبيق جوال' },
                { en: 'MVP Sprint', ar: 'إطلاق MVP' },
                { en: 'Tech Partner', ar: 'شريك تقني' },
              ].map((opt, idx) => (
                <button
                  key={opt.en}
                  type="button"
                  onClick={() => setSelectedScope(idx)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    border: `1px solid ${selectedScope === idx ? deckTheme.copper10 : deckTheme.borderSubtle}`,
                    background: selectedScope === idx ? 'rgba(214, 106, 60, 0.18)' : deckTheme.obsidian60,
                    color: selectedScope === idx ? deckTheme.copperGlow : deckTheme.textPrimary,
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {opt[language]}
                </button>
              ))}
            </div>

            <a
              href={siteContent.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: '14px 22px',
                borderRadius: 12,
                background: `linear-gradient(135deg, ${deckTheme.copper10}, ${deckTheme.copperGlow})`,
                color: '#070B12',
                fontSize: 15,
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              <InstagramSvg size={18} />
              <span>{siteContent.stations.contact.ctaButton[language]}</span>
              <ExternalLink size={14} />
            </a>

            <p style={{ margin: 0, fontSize: 12.5, color: deckTheme.textSecondary }}>
              {siteContent.contact.responseTime[language]}
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      onClick={() => {
        // Clicking anywhere outside the monitor returns to Room View
        if (isInWebsite) {
          onSelectStation('hub');
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        background: deckTheme.obsidian60,
        perspective: '1400px',
        cursor: isInWebsite ? 'zoom-out' : 'default',
      }}
    >
      {/* ===================================================================
          LOCKED 16:9 CONTROL DECK BACKGROUND
      =================================================================== */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 'max(100vw, calc(100vh * 16 / 9))',
          height: 'max(100vh, calc(100vw * 9 / 16))',
          transformStyle: 'preserve-3d',
          transform: `translate(-50%, calc(-50% + ${panYPercent}%)) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`,
          transition: 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="/assets/layers/layer2-desk-pov-v3.jpg"
          alt="ARC Tech Control Deck"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            pointerEvents: 'none',
          }}
        />

        {/* ROOM VIEW MONITOR PREVIEW (Tucked inside curved monitor bezel) */}
        {!isInWebsite && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation(lastWebsiteSection);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onSelectStation(lastWebsiteSection);
              }
            }}
            aria-label="Open ARC Tech Website"
            style={{
              position: 'absolute',
              left: '28.5%',
              top: '32.8%',
              width: '43.0%',
              height: '31.6%',
              overflow: 'hidden',
              borderRadius: 4,
              cursor: 'pointer',
              background: !hasOpenedWebsiteOnce
                ? 'rgba(7, 11, 18, 0.25)'
                : deckTheme.obsidian60,
            }}
          >
            {!hasOpenedWebsiteOnce ? (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArcTechLogoSvg variant="dark-bg" height={42} />
              </div>
            ) : (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '200%',
                  height: '200%',
                  transform: 'scale(0.5)',
                  transformOrigin: 'top left',
                  pointerEvents: 'none',
                }}
              >
                {renderWebsiteUI(true)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===================================================================
          ZOOMED-IN WEBSITE (1:1 NATIVE RESOLUTION — ZERO BLURRY SCALING!)
          Framed cleanly so the zoomed Control Deck wall & desk stay visible around it
      =================================================================== */}
      {isInWebsite && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(16px, 3vw, 38px)',
            pointerEvents: 'none',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              pointerEvents: 'auto',
              cursor: 'default',
              width: '100%',
              height: '100%',
              borderRadius: 14,
              overflow: 'hidden',
              border: '1px solid rgba(167, 182, 200, 0.18)',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.85)',
              animation: 'arcOsFadeIn 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {renderWebsiteUI(false)}
          </div>
        </div>
      )}
    </div>
  );
};
