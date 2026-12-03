import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

interface BrandChromeProps {
  sceneLabel: string;
}

export const BrandChrome: React.FC<BrandChromeProps> = ({sceneLabel}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle ambient background glow drift
  const glowX = 50 + Math.sin(frame * 0.02) * 18;
  const glowY = 28 + Math.cos(frame * 0.015) * 10;

  return (
    <>
      {/* Deep Teal Fintech Gradient Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, #156275 0%, ${COLORS.primaryDark} 52%, ${COLORS.primaryDeep} 100%)`,
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.09,
          backgroundImage:
            'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Top Safe Header Bar (below TikTok/IG top icons) */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: 'rgba(7, 42, 51, 0.78)',
            border: '1.5px solid rgba(227, 160, 8, 0.45)',
            borderRadius: 999,
            padding: '10px 22px 10px 12px',
            boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
          }}
        >
          <Img
            src={staticFile('assets/logo_kaladigital.jpg')}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              objectFit: 'cover',
              border: `2px solid ${COLORS.accent}`,
            }}
          />
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                color: COLORS.white,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              KalaDigital
            </span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                color: COLORS.accentBright,
                fontSize: 16,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              @kaladigital.id
            </span>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            borderRadius: 999,
            padding: '10px 20px',
            fontFamily: FONT_FAMILY,
            color: COLORS.neutralLight,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
          }}
        >
          {sceneLabel}
        </div>
      </div>

      {/* Sleek Top Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 56,
          right: 56,
          height: 6,
          borderRadius: 999,
          background: 'rgba(255, 255, 255, 0.14)',
          overflow: 'hidden',
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accentBright})`,
          }}
        />
      </div>
    </>
  );
};
