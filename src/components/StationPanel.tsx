import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Mail,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { colors, surfaceThemes, typography } from '../design-system/tokens';
import type { SurfaceMode } from '../design-system/tokens';
import { siteContent } from '../content/siteContent';
import type { Language, StationId } from '../content/siteContent';

const InstagramIcon: React.FC<{ size?: number; color?: string }> = ({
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

interface StationPanelProps {
  activeStation: StationId;
  onSelectStation: (id: StationId) => void;
  language: Language;
  surfaceMode: SurfaceMode;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export const StationPanel: React.FC<StationPanelProps> = ({
  activeStation,
  onSelectStation,
  language,
  surfaceMode,
  isExpanded,
  onToggleExpand,
}) => {
  const isRtl = language === 'ar';
  const theme = surfaceThemes[surfaceMode];
  const station = siteContent.stations[activeStation];

  return (
    <aside
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed',
        top: 84,
        [isRtl ? 'left' : 'right']: 24,
        width: 'min(420px, calc(100vw - 32px))',
        maxHeight: isExpanded ? 'calc(100vh - 196px)' : 'auto',
        zIndex: 20,
        background:
          surfaceMode === 'navy'
            ? 'rgba(16, 28, 45, 0.86)'
            : 'rgba(243, 240, 232, 0.90)',
        color: theme.text,
        border: `1px solid ${theme.border}`,
        borderRadius: 20,
        backdropFilter: 'blur(18px)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.32)',
        fontFamily: isRtl ? typography.arabicFont : typography.latinFont,
        letterSpacing: isRtl ? 0 : undefined,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'all 240ms ease',
      }}
    >
      {/* Panel Header */}
      <div
        style={{
          padding: '18px 20px 14px',
          borderBottom: isExpanded ? `1px solid ${theme.border}` : 'none',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 700,
              color: colors.orangeCore,
              letterSpacing: isRtl ? 0 : '0.12em',
              marginBottom: 6,
            }}
          >
            {station.badge[language]}
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 800,
              lineHeight: 1.25,
              color: theme.text,
            }}
          >
            {station.title[language]}
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={isExpanded ? siteContent.hud.closePanel[language] : siteContent.hud.openPanel[language]}
          style={{
            flexShrink: 0,
            width: 34,
            height: 34,
            borderRadius: 10,
            border: `1px solid ${theme.border}`,
            background: theme.bgElevated,
            color: theme.text,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Scrollable Body */}
      {isExpanded && (
        <div
          style={{
            padding: '16px 20px 20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 14,
              lineHeight: 1.65,
              color: theme.textSecondary,
            }}
          >
            {station.description[language]}
          </p>

          {/* 01. HUB CONTENT */}
          {activeStation === 'hub' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                onClick={() => onSelectStation('services')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: 'none',
                  background: `linear-gradient(135deg, ${colors.orangeCore}, ${colors.orangeBright})`,
                  color: colors.creamBright,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <span>{siteContent.stations.hub.primaryCta[language]}</span>
                {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </button>

              <a
                href={siteContent.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '11px 16px',
                  borderRadius: 12,
                  border: `1px solid ${theme.border}`,
                  background: theme.bgElevated,
                  color: theme.text,
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <InstagramIcon size={16} color={colors.orangeCore} />
                <span>{siteContent.stations.hub.secondaryCta[language]}</span>
              </a>
            </div>
          )}

          {/* 02. SERVICES CONTENT */}
          {activeStation === 'services' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {siteContent.servicesList.map((svc) => (
                <div
                  key={svc.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: theme.bgElevated,
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: colors.orangeCore,
                        fontFamily: typography.latinFont,
                      }}
                    >
                      {svc.code}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: theme.textSecondary,
                      }}
                    >
                      {svc.timeline[language]}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 700, color: theme.text }}>
                    {svc.title[language]}
                  </h3>
                  <p style={{ margin: '0 0 10px', fontSize: 13, lineHeight: 1.55, color: theme.textSecondary }}>
                    {svc.summary[language]}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {svc.deliverables[language].map((item) => (
                      <span
                        key={item}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11.5,
                          padding: '4px 9px',
                          borderRadius: 999,
                          background:
                            surfaceMode === 'navy'
                              ? 'rgba(245, 242, 234, 0.07)'
                              : 'rgba(16, 28, 45, 0.06)',
                          color: theme.text,
                        }}
                      >
                        <CheckCircle2 size={11} color={colors.orangeCore} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 03. WORK / SHOWCASE CONTENT */}
          {activeStation === 'work' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {siteContent.projectsList.map((proj) => (
                <div
                  key={proj.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: theme.bgElevated,
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: colors.orangeCore,
                      }}
                    >
                      {proj.category[language]}
                    </span>
                    <span style={{ fontSize: 11, color: theme.textSecondary }}>{proj.year}</span>
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 700, color: theme.text }}>
                    {proj.title[language]}
                  </h3>
                  <p style={{ margin: '0 0 10px', fontSize: 13, lineHeight: 1.55, color: theme.textSecondary }}>
                    {proj.description[language]}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          fontFamily: typography.latinFont,
                          padding: '3px 8px',
                          borderRadius: 6,
                          background: 'rgba(214, 106, 60, 0.14)',
                          color: colors.orangeBright,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 04. TEAM CONTENT */}
          {activeStation === 'team' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {siteContent.teamPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: theme.bgElevated,
                    border: `1px solid ${theme.border}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      minWidth: 56,
                      padding: '8px 6px',
                      borderRadius: 10,
                      background: 'rgba(214, 106, 60, 0.14)',
                      color: colors.orangeBright,
                      fontFamily: typography.latinFont,
                      fontWeight: 800,
                      fontSize: 13,
                      textAlign: 'center',
                    }}
                  >
                    {pillar.metric}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: 14.5, fontWeight: 700, color: theme.text }}>
                      {pillar.title[language]}
                    </h3>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: theme.textSecondary }}>
                      {pillar.description[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 05. CONTACT CONTENT */}
          {activeStation === 'contact' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a
                href={siteContent.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '14px 18px',
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${colors.orangeCore}, ${colors.orangeBright})`,
                  color: colors.creamBright,
                  fontSize: 14.5,
                  fontWeight: 700,
                  textDecoration: 'none',
                  boxShadow: '0 10px 26px rgba(214, 106, 60, 0.32)',
                }}
              >
                <InstagramIcon size={18} />
                <span>{siteContent.stations.contact.ctaButton[language]}</span>
                <ExternalLink size={14} />
              </a>

              {siteContent.contact.whatsappUrl && (
                <a
                  href={siteContent.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '11px 16px',
                    borderRadius: 12,
                    border: `1px solid ${theme.border}`,
                    background: theme.bgElevated,
                    color: theme.text,
                    fontSize: 13.5,
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <MessageCircle size={16} color={colors.orangeCore} />
                  <span>WhatsApp</span>
                </a>
              )}

              {siteContent.contact.email && (
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '11px 16px',
                    borderRadius: 12,
                    border: `1px solid ${theme.border}`,
                    background: theme.bgElevated,
                    color: theme.text,
                    fontSize: 13.5,
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <Mail size={16} color={colors.orangeCore} />
                  <span>{siteContent.contact.email}</span>
                </a>
              )}

              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: theme.textSecondary,
                  textAlign: 'center',
                }}
              >
                {siteContent.contact.responseTime[language]}
              </p>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
