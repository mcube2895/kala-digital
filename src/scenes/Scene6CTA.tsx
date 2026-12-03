import React from 'react';
import {Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 6 (47 - 58s | 330 frames):
 * OFFER + LEAD MAGNET + LYNK.ID CTA:
 * Thumbnail produk resmi, coret harga Rp129.000 -> Rp49.000 sekali bayar selamanya,
 * bonus info versi GRATIS Rp0 di paling atas, dan tombol CTA lynk.id/kaladigital.id!
 */
export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const productPop = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const pricePop = spring({frame: Math.max(0, frame - 35), fps, config: {damping: 12, stiffness: 190}});
  const freePop = spring({frame: Math.max(0, frame - 150), fps, config: {damping: 14, stiffness: 180}});
  const ctaPop = spring({frame: Math.max(0, frame - 285), fps, config: {damping: 12, stiffness: 200}});

  const ctaPulse = 1 + Math.sin(frame * 0.22) * 0.035;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 195,
        paddingLeft: 50,
        paddingRight: 50,
      }}
    >
      {/* Product Preview Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 940,
          background: COLORS.white,
          borderRadius: 34,
          padding: 28,
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.48)',
          border: `4px solid ${COLORS.accent}`,
          display: 'flex',
          gap: 28,
          alignItems: 'center',
          transform: `scale(${0.92 + productPop * 0.08})`,
          opacity: productPop,
        }}
      >
        <Img
          src={staticFile('assets/thumbnail_personal_finance_pro.jpg')}
          style={{
            width: 310,
            height: 310,
            borderRadius: 24,
            objectFit: 'cover',
            border: '2px solid #E2E8F0',
            flexShrink: 0,
          }}
        />
        <div style={{flex: 1}}>
          <div
            style={{
              display: 'inline-block',
              background: COLORS.accentSoft,
              color: '#92400E',
              fontFamily: FONT_FAMILY,
              fontSize: 19,
              fontWeight: 900,
              padding: '6px 16px',
              borderRadius: 999,
              marginBottom: 12,
            }}
          >
            ⭐ BEST SELLER KALADIGITAL
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 34,
              fontWeight: 900,
              color: COLORS.primaryDark,
              lineHeight: 1.15,
              marginBottom: 14,
            }}
          >
            Kala Personal Finance & Budgeting Pro
          </div>

          {/* Price Slash Block */}
          <div style={{transform: `scale(${pricePop})`, transformOrigin: 'left center'}}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.neutralMuted,
                textDecoration: 'line-through',
              }}
            >
              Harga Normal Rp 129.000
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 58,
                fontWeight: 900,
                color: COLORS.primary,
                lineHeight: 1.05,
              }}
            >
              Rp 49.000
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 21,
                fontWeight: 800,
                color: COLORS.emerald,
                marginTop: 6,
              }}
            >
              ✓ Sekali Bayar • Pakai Selamanya
            </div>
          </div>
        </div>
      </div>

      {/* Free Lead Magnet Callout */}
      <div
        style={{
          marginTop: 24,
          width: '100%',
          maxWidth: 940,
          background: '#ECFDF5',
          border: `2.5px solid ${COLORS.emerald}`,
          borderRadius: 24,
          padding: '20px 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 24px rgba(16, 185, 129, 0.14)',
          transform: `translateY(${(1 - freePop) * 28}px)`,
          opacity: freePop,
        }}
      >
        <div style={{fontFamily: FONT_FAMILY, fontSize: 26, fontWeight: 900, color: COLORS.primaryDark}}>
          🎁 Mau coba dulu? Ada versi <span style={{color: '#047857'}}>GRATIS (Rp0)</span> di atas etalase!
        </div>
      </div>

      {/* Pulsing Lynk.id CTA Button */}
      <div
        style={{
          marginTop: 28,
          background: `linear-gradient(135deg, ${COLORS.accentBright}, ${COLORS.accent})`,
          color: COLORS.primaryDeep,
          borderRadius: 999,
          padding: '24px 52px',
          boxShadow: '0 20px 44px rgba(227, 160, 8, 0.5)',
          textAlign: 'center',
          transform: `scale(${ctaPop * ctaPulse})`,
          opacity: ctaPop,
        }}
      >
        <div style={{fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 800, letterSpacing: '0.04em'}}>
          KLIK LINK DI BIO @KALADIGITAL.ID
        </div>
        <div style={{fontFamily: FONT_FAMILY, fontSize: 40, fontWeight: 900, marginTop: 4}}>
          lynk.id/kaladigital.id 👇
        </div>
      </div>
    </div>
  );
};
