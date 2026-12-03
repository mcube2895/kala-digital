import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

const LEAKS = [
  {
    title: 'Kopi & Nongkrong',
    amount: '-Rp 680.000',
    tag: 'Bocor Halus',
    delay: 25,
  },
  {
    title: 'Checkout Impulsif',
    amount: '-Rp 1.250.000',
    tag: 'Tanpa Batas',
    delay: 55,
  },
  {
    title: 'Cicilan & PayLater',
    amount: '-Rp 1.450.000',
    tag: 'Numpuk Tiap Bulan',
    delay: 85,
  },
];

/**
 * Scene 2 (6 - 14s | 240 frames):
 * PAIN & INSIGHT: Bukan karena gaji kurang, tapi karena nggak langsung dibagi posnya!
 */
export const Scene2Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleIn = spring({
    frame,
    fps,
    config: {damping: 15, stiffness: 160},
  });

  const insightPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: {damping: 14, stiffness: 180},
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 215,
        paddingLeft: 56,
        paddingRight: 56,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 54,
          fontWeight: 900,
          color: COLORS.primaryDark,
          textAlign: 'center',
          lineHeight: 1.15,
          marginBottom: 34,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 24}px)`,
        }}
      >
        Bukan Gajinya Kurang...
        <br />
        <span style={{color: '#D97706'}}>Tapi Belum Dibagi Posnya!</span>
      </div>

      {/* 3 Animated Money Leak Cards */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {LEAKS.map((leak, idx) => {
          const anim = spring({
            frame: Math.max(0, frame - leak.delay),
            fps,
            config: {damping: 14, stiffness: 180},
          });
          return (
            <div
              key={leak.title}
              style={{
                background: 'rgba(255, 255, 255, 0.96)',
                borderRadius: 26,
                padding: '26px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.3)',
                borderLeft: `10px solid ${COLORS.danger}`,
                transform: `translateX(${(1 - anim) * (idx % 2 === 0 ? -90 : 90)}px)`,
                opacity: anim,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.neutralDark,
                  }}
                >
                  {leak.title}
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    marginTop: 6,
                    background: COLORS.dangerSoft,
                    color: COLORS.danger,
                    fontFamily: FONT_FAMILY,
                    fontSize: 20,
                    fontWeight: 700,
                    padding: '4px 14px',
                    borderRadius: 999,
                  }}
                >
                  {leak.tag}
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 38,
                  fontWeight: 900,
                  color: COLORS.danger,
                }}
              >
                {leak.amount}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Insight Pill */}
      <div
        style={{
          marginTop: 34,
          background: '#FEF3C7',
          border: `2.5px solid ${COLORS.accent}`,
          borderRadius: 24,
          padding: '20px 34px',
          fontFamily: FONT_FAMILY,
          fontSize: 29,
          fontWeight: 900,
          color: '#92400E',
          textAlign: 'center',
          boxShadow: '0 12px 26px rgba(217, 119, 6, 0.16)',
          transform: `scale(${insightPop})`,
          opacity: insightPop,
        }}
      >
        Tanpa sistem pos gaji ➔ Uang habis tanpa jejak!
      </div>
    </div>
  );
};
