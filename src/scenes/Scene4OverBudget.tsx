import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 4 (25 - 36s | 330 frames):
 * REM OTOMATIS & ALARM OVER BUDGET:
 * Menunjukkan 04_TRANSAKSI harian + 03_ALOKASI_GAJI.
 * Saat transaksi "Belanja Online" masuk, bar melampaui batas -> badge merah OVER BUDGET menyala!
 */
export const Scene4OverBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: {damping: 15, stiffness: 160},
  });

  // Impulse transaction enters at frame 150 (syncs with "Tinggal catat jajan di jurnal harian")
  const txAdded = frame >= 150;
  const txPop = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: {damping: 12, stiffness: 200},
  });

  // Spending bar climbs from 65% to 122% between frame 220 and 275 (syncs with "alarm OVER BUDGET langsung nyala merah")
  const spendPct = interpolate(frame, [220, 275], [65, 122], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const spendRp = Math.round(
    interpolate(frame, [220, 275], [390000, 735000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isOver = frame >= 265;
  const alarmPulse = isOver ? 1 + Math.sin(frame * 0.4) * 0.06 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 210,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 52,
          fontWeight: 900,
          color: COLORS.white,
          textAlign: 'center',
          lineHeight: 1.15,
          marginBottom: 28,
          opacity: cardIn,
        }}
      >
        Rem Otomatis Anti
        <br />
        <span style={{color: COLORS.accentBright}}>Checkout Impulsif!</span>
      </div>

      {/* Main Budget Control Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 36,
          boxShadow: '0 26px 60px rgba(0, 0, 0, 0.42)',
          border: `4px solid ${isOver ? COLORS.danger : COLORS.primaryLight}`,
          transform: `translateY(${(1 - cardIn) * 35}px)`,
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 800,
              color: COLORS.primary,
              background: '#E0F2FE',
              padding: '8px 18px',
              borderRadius: 999,
            }}
          >
            03_ALOKASI_GAJI • Kontrol Sub-Kategori
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.neutralMuted,
            }}
          >
            Jatah: Rp 600.000
          </span>
        </div>

        {/* Category Row 1: Aman */}
        <div
          style={{
            background: COLORS.neutralLight,
            borderRadius: 20,
            padding: '20px 24px',
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <span style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 800, color: COLORS.neutralDark}}>
              Makan & Groceries
            </span>
            <span
              style={{
                background: COLORS.emeraldSoft,
                color: '#047857',
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 900,
                padding: '6px 16px',
                borderRadius: 999,
              }}
            >
              ✓ AMAN (68%)
            </span>
          </div>
          <div style={{height: 16, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div style={{width: '68%', height: '100%', background: COLORS.emerald, borderRadius: 999}} />
          </div>
        </div>

        {/* Category Row 2: Belanja Online & Kopi (Triggers OVER BUDGET) */}
        <div
          style={{
            background: isOver ? '#FFF1F2' : COLORS.neutralLight,
            borderRadius: 22,
            padding: '24px 26px',
            border: `2.5px solid ${isOver ? COLORS.danger : '#CBD5E1'}`,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 900, color: COLORS.neutralDark}}>
                Belanja Online & Kopi
              </div>
              <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 700, color: COLORS.neutralMuted}}>
                Terpakai: Rp {spendRp.toLocaleString('id-ID')} / Rp 600.000
              </div>
            </div>
            <div
              style={{
                background: isOver ? COLORS.danger : COLORS.accentSoft,
                color: isOver ? COLORS.white : '#92400E',
                fontFamily: FONT_FAMILY,
                fontSize: 23,
                fontWeight: 900,
                padding: '10px 22px',
                borderRadius: 999,
                transform: `scale(${alarmPulse})`,
                boxShadow: isOver ? '0 8px 24px rgba(239, 68, 68, 0.5)' : 'none',
              }}
            >
              {isOver ? '🚨 OVER BUDGET!' : 'HAMPIR HABIS'}
            </div>
          </div>

          <div style={{height: 20, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden'}}>
            <div
              style={{
                width: `${Math.min(100, spendPct)}%`,
                height: '100%',
                background: isOver ? COLORS.danger : COLORS.accent,
                borderRadius: 999,
              }}
            />
          </div>
        </div>

        {/* Incoming Transaction Toast (from 04_TRANSAKSI) */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: 20,
            padding: '20px 26px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: txAdded ? txPop : 0.25,
            transform: `scale(${txAdded ? 0.94 + txPop * 0.06 : 0.96})`,
          }}
        >
          <div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 18, fontWeight: 700, color: COLORS.accentBright}}>
              + INPUT BARU DI 04_TRANSAKSI
            </div>
            <div style={{fontFamily: FONT_FAMILY, fontSize: 25, fontWeight: 800, color: COLORS.white, marginTop: 2}}>
              Flash Sale Marketplace (E-Wallet)
            </div>
          </div>
          <div style={{fontFamily: FONT_FAMILY, fontSize: 32, fontWeight: 900, color: '#F87171'}}>
            -Rp 345.000
          </div>
        </div>
      </div>
    </div>
  );
};
