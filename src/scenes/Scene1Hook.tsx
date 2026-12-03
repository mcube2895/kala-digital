import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 1 (0 - 6s | 180 frames):
 * HOOK: "Baru tanggal 15... saldo rekening udah tinggal segini?!"
 * Kalender melompat dari Tgl 1 -> Tgl 15, saldo anjlok dari Rp 5.000.000 -> Rp 127.400.
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 160},
  });

  // Day jumps from 1 to 15 between frame 15 and 65
  const currentDay = Math.round(
    interpolate(frame, [15, 65], [1, 15], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Balance drops dramatically from Rp 5.000.000 to Rp 127.400
  const balance = Math.round(
    interpolate(frame, [20, 75], [5000000, 127400], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isLow = frame >= 60;
  const shakeX = isLow && frame < 115 ? Math.sin(frame * 1.4) * 7 : 0;

  const hookBadgePop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: {damping: 12, stiffness: 200},
  });

  const formattedBalance = `Rp ${balance.toLocaleString('id-ID')}`;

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
      {/* Big Hook Headline */}
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 66,
          fontWeight: 900,
          color: COLORS.white,
          textAlign: 'center',
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          marginBottom: 34,
          transform: `scale(${0.92 + cardIn * 0.08})`,
          opacity: cardIn,
        }}
      >
        GAJI SELALU HABIS
        <br />
        <span style={{color: COLORS.accentBright}}>SEBELUM TGL 20?</span>
      </div>

      {/* Bank App & Calendar Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          background: COLORS.white,
          borderRadius: 36,
          padding: 40,
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.45)',
          border: `4px solid ${isLow ? COLORS.danger : COLORS.accent}`,
          transform: `translateX(${shakeX}px) translateY(${(1 - cardIn) * 40}px)`,
        }}
      >
        {/* Top Row: Calendar Badge + Status */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 30,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              background: COLORS.neutralLight,
              borderRadius: 22,
              padding: '14px 24px',
              border: '2px solid #E2E8F0',
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 16,
                background: isLow ? COLORS.danger : COLORS.primary,
                color: COLORS.white,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_FAMILY,
              }}
            >
              <span style={{fontSize: 13, fontWeight: 700, opacity: 0.9}}>TGL</span>
              <span style={{fontSize: 32, fontWeight: 900, lineHeight: 1}}>{currentDay}</span>
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 20,
                  color: COLORS.neutralMuted,
                  fontWeight: 600,
                }}
              >
                Kalender Bulanan
              </div>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 28,
                  color: COLORS.neutralDark,
                  fontWeight: 800,
                }}
              >
                {currentDay <= 3 ? 'Baru Gajian!' : 'Pertengahan Bulan'}
              </div>
            </div>
          </div>

          <div
            style={{
              background: isLow ? COLORS.dangerSoft : COLORS.emeraldSoft,
              color: isLow ? COLORS.danger : COLORS.emerald,
              padding: '12px 22px',
              borderRadius: 999,
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            {isLow ? 'SALDO KRITIS!' : 'GAJI MASUK'}
          </div>
        </div>

        {/* Saldo Rekening Display */}
        <div
          style={{
            background: isLow ? '#FFF5F5' : '#F0FDF4',
            borderRadius: 24,
            padding: '32px 36px',
            border: `2px dashed ${isLow ? '#FCA5A5' : '#86EFAC'}`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.neutralMuted,
              marginBottom: 8,
            }}
          >
            Sisa Saldo Rekening Utama
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 74,
              fontWeight: 900,
              color: isLow ? COLORS.danger : COLORS.primary,
              letterSpacing: '-0.03em',
            }}
          >
            {formattedBalance}
          </div>

          {/* Draining Bar */}
          <div
            style={{
              marginTop: 22,
              height: 18,
              borderRadius: 999,
              background: '#E2E8F0',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.max(3, (balance / 5000000) * 100)}%`,
                height: '100%',
                borderRadius: 999,
                background: isLow ? COLORS.danger : COLORS.emerald,
              }}
            />
          </div>
        </div>
      </div>

      {/* Punchy Stamp */}
      <div
        style={{
          marginTop: 34,
          background: COLORS.danger,
          color: COLORS.white,
          fontFamily: FONT_FAMILY,
          fontSize: 32,
          fontWeight: 900,
          padding: '16px 36px',
          borderRadius: 18,
          boxShadow: '0 14px 32px rgba(239, 68, 68, 0.45)',
          transform: `rotate(-2deg) scale(${hookBadgePop})`,
          opacity: hookBadgePop,
        }}
      >
        GAJI CUMA NUMPANG LEWAT!
      </div>
    </div>
  );
};
