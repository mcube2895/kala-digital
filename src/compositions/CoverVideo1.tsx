import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {KalaNarrator} from '../components/KalaNarrator';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Sampul / Cover TikTok & Instagram Reels (1080x1920)
 * Dirancang dengan 1:1 Center Safe Zone (y: 420..1500) agar judul utama,
 * karakter kartun, dan preview produk TIDAK terpotong di Grid Profil Instagram!
 */
export const CoverVideo1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, #16687C 0%, ${COLORS.primaryDark} 58%, ${COLORS.primaryDeep} 100%)`,
        overflow: 'hidden',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.1,
          backgroundImage:
            'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Top Brand Strip (visible in 9:16 TikTok/Reels feed) */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(4, 28, 35, 0.85)',
            border: `2px solid ${COLORS.accent}`,
            borderRadius: 999,
            padding: '12px 30px 12px 14px',
            boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
          }}
        >
          <Img
            src={staticFile('assets/logo_kaladigital.jpg')}
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              objectFit: 'cover',
              border: `2px solid ${COLORS.accentBright}`,
            }}
          />
          <span style={{color: COLORS.white, fontSize: 28, fontWeight: 900}}>
            KalaDigital <span style={{color: COLORS.accentBright}}>• @kaladigital.id</span>
          </span>
        </div>
      </div>

      {/* ================= 1:1 INSTAGRAM PROFILE GRID SAFE ZONE (420px .. 1500px) ================= */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 52,
          right: 52,
          height: 1090,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Alert Pill */}
        <div
          style={{
            background: COLORS.danger,
            color: COLORS.white,
            fontSize: 32,
            fontWeight: 900,
            padding: '14px 36px',
            borderRadius: 999,
            letterSpacing: '0.04em',
            boxShadow: '0 14px 30px rgba(239, 68, 68, 0.45)',
          }}
        >
          🚨 STOP HABIS SEBELUM TGL 20!
        </div>

        {/* Giant High-Contrast Headline */}
        <div
          style={{
            textAlign: 'center',
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
          }}
        >
          <div style={{fontSize: 108, fontWeight: 900, color: COLORS.white}}>GAJI CUMA</div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              color: COLORS.accentBright,
              textShadow: '0 10px 30px rgba(227, 160, 8, 0.4)',
            }}
          >
            NUMPANG LEWAT?
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 36,
              fontWeight: 800,
              color: '#E2E8F0',
            }}
          >
            Cara Bagi Gaji Otomatis 50/20/20/10 Tanpa Ribet Rumus!
          </div>
        </div>

        {/* Center Visual: Product Card + Neat Cartoon Male Narrator */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            position: 'relative',
            marginTop: 10,
          }}
        >
          {/* Product Thumbnail Mockup */}
          <div
            style={{
              width: 590,
              background: COLORS.white,
              borderRadius: 32,
              padding: 18,
              border: `5px solid ${COLORS.accent}`,
              boxShadow: '0 26px 56px rgba(0, 0, 0, 0.5)',
              transform: 'rotate(-2deg)',
            }}
          >
            <Img
              src={staticFile('assets/thumbnail_personal_finance_pro.jpg')}
              style={{
                width: '100%',
                height: 410,
                objectFit: 'cover',
                borderRadius: 20,
              }}
            />
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 8px',
              }}
            >
              <span style={{fontSize: 24, fontWeight: 900, color: COLORS.primaryDark}}>
                7 Tab + 7 Grafik Otomatis
              </span>
              <span
                style={{
                  background: COLORS.emeraldSoft,
                  color: '#047857',
                  fontSize: 22,
                  fontWeight: 900,
                  padding: '6px 16px',
                  borderRadius: 999,
                }}
              >
                Excel & Sheets
              </span>
            </div>
          </div>

          {/* Neat Cartoon Male Narrator */}
          <div style={{marginRight: -16, marginBottom: -12}}>
            <KalaNarrator expression="pointing" talking={false} scale={1.18} />
          </div>
        </div>

        {/* Bottom Safe-Zone Offer Strip */}
        <div
          style={{
            width: '100%',
            background: `linear-gradient(135deg, ${COLORS.accentBright}, ${COLORS.accent})`,
            color: COLORS.primaryDeep,
            borderRadius: 26,
            padding: '22px 34px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 18px 40px rgba(227, 160, 8, 0.45)',
          }}
        >
          <div style={{fontSize: 34, fontWeight: 900}}>
            PROMO Rp49RB <span style={{fontSize: 26, fontWeight: 800}}>(Ada Versi GRATIS!)</span>
          </div>
          <div
            style={{
              background: COLORS.primaryDeep,
              color: COLORS.accentBright,
              fontSize: 26,
              fontWeight: 900,
              padding: '10px 22px',
              borderRadius: 999,
            }}
          >
            LINK DI BIO 👇
          </div>
        </div>
      </div>

      {/* Bottom 9:16 Footer */}
      <div
        style={{
          position: 'absolute',
          bottom: 165,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#CBD5E1',
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        lynk.id/kaladigital.id • Sekali Beli, Pakai Selamanya
      </div>
    </AbsoluteFill>
  );
};
