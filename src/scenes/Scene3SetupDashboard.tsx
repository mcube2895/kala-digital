import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 3 (14 - 25s | 330 frames):
 * DEMO SETUP & DASHBOARD: Ketik gaji di Kotak Kuning (Rp 5.000.000 -> Rp 8.000.000),
 * 4 pos (Needs 50%, Wants 20%, Savings 20%, Debt 10%) & grafik 12 bulan langsung bergerak otomatis!
 */
export const Scene3SetupDashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const panelIn = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 160},
  });

  // Salary smoothly switches from 5,000,000 to 8,000,000 around frame 155..220 (syncs with "kotak kuning, mau 5 juta atau 8 juta")
  const salary = Math.round(
    interpolate(frame, [155, 220], [5000000, 8000000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isTyping = frame >= 140 && frame <= 235;
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  const buckets = [
    {label: 'Needs (Kebutuhan)', pct: 50, color: COLORS.primary},
    {label: 'Wants (Jajan/Gaya Hidup)', pct: 20, color: COLORS.accent},
    {label: 'Savings (Tabungan)', pct: 20, color: COLORS.emerald},
    {label: 'Debt (Cicilan)', pct: 10, color: '#6366F1'},
  ];

  const months = [
    {m: 'Jan', h: 52},
    {m: 'Feb', h: 64},
    {m: 'Mar', h: 58},
    {m: 'Apr', h: 74},
    {m: 'Mei', h: 82},
    {m: 'Jun', h: 90},
  ];

  const chartGrow = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: {damping: 16, stiffness: 120},
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 205,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      {/* Tab Pill Header */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 22,
          opacity: panelIn,
        }}
      >
        <div
          style={{
            background: COLORS.accent,
            color: COLORS.primaryDeep,
            fontFamily: FONT_FAMILY,
            fontSize: 22,
            fontWeight: 900,
            padding: '10px 24px',
            borderRadius: 999,
          }}
        >
          01_SETUP_PANDUAN
        </div>
        <div
          style={{
            background: 'rgba(255,255,255,0.14)',
            color: COLORS.white,
            fontFamily: FONT_FAMILY,
            fontSize: 22,
            fontWeight: 700,
            padding: '10px 24px',
            borderRadius: 999,
          }}
        >
          02_DASHBOARD_UTAMA
        </div>
      </div>

      {/* Interactive Spreadsheet Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          background: COLORS.white,
          borderRadius: 34,
          padding: 34,
          boxShadow: '0 26px 60px rgba(0, 0, 0, 0.45)',
          transform: `translateY(${(1 - panelIn) * 35}px)`,
          opacity: panelIn,
        }}
      >
        {/* Yellow Input Cell Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: COLORS.yellowInput,
            border: `3.5px solid ${isTyping ? COLORS.accent : COLORS.yellowBorder}`,
            borderRadius: 22,
            padding: '22px 28px',
            marginBottom: 28,
            boxShadow: isTyping ? '0 0 0 6px rgba(234, 179, 8, 0.28)' : 'none',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 19,
                fontWeight: 800,
                color: '#854D0E',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              ✏️ Kotak Kuning — Input Gaji Bulanan
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 600,
                color: '#A16207',
                marginTop: 4,
              }}
            >
              Cukup isi angka di sini, sisanya otomatis!
            </div>
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 44,
              fontWeight: 900,
              color: COLORS.primaryDark,
              background: COLORS.white,
              padding: '10px 22px',
              borderRadius: 16,
              border: '2px solid #FDE047',
            }}
          >
            Rp {salary.toLocaleString('id-ID')}
            {isTyping && cursorBlink ? '|' : ''}
          </div>
        </div>

        {/* 4 Automatic Allocation Buckets */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            marginBottom: 26,
          }}
        >
          {buckets.map((b) => {
            const val = Math.round((salary * b.pct) / 100);
            return (
              <div
                key={b.label}
                style={{
                  background: COLORS.neutralLight,
                  borderRadius: 20,
                  padding: '20px 22px',
                  borderLeft: `8px solid ${b.color}`,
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
                      fontFamily: FONT_FAMILY,
                      fontSize: 20,
                      fontWeight: 700,
                      color: COLORS.neutralMuted,
                    }}
                  >
                    {b.label}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 20,
                      fontWeight: 900,
                      color: b.color,
                    }}
                  >
                    {b.pct}%
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 34,
                    fontWeight: 900,
                    color: COLORS.neutralDark,
                  }}
                >
                  Rp {val.toLocaleString('id-ID')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Animated Cashflow Mini Chart */}
        <div
          style={{
            background: '#08333E',
            borderRadius: 22,
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <div style={{width: 290}}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.accentBright,
                marginBottom: 6,
              }}
            >
              EXECUTIVE DASHBOARD
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 28,
                fontWeight: 900,
                color: COLORS.white,
                lineHeight: 1.2,
              }}
            >
              Status Keuangan:
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 12,
                background: COLORS.emerald,
                color: COLORS.white,
                fontFamily: FONT_FAMILY,
                fontSize: 22,
                fontWeight: 900,
                padding: '6px 18px',
                borderRadius: 999,
              }}
            >
              ● SEHAT & TERKONTROL
            </div>
          </div>

          <div style={{display: 'flex', alignItems: 'flex-end', gap: 18, height: 145}}>
            {months.map((item, idx) => {
              const barH = item.h * 1.3 * Math.min(1, chartGrow * 1.15);
              return (
                <div
                  key={item.m}
                  style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}
                >
                  <div
                    style={{
                      width: 34,
                      height: Math.max(12, barH),
                      borderRadius: '10px 10px 4px 4px',
                      background:
                        idx >= 4
                          ? `linear-gradient(180deg, ${COLORS.accentBright}, ${COLORS.accent})`
                          : `linear-gradient(180deg, #2DD4BF, ${COLORS.primaryLight})`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 17,
                      fontWeight: 700,
                      color: '#CBD5E1',
                    }}
                  >
                    {item.m}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
