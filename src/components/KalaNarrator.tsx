import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {NarratorExpression} from '../data/video1Script';

interface KalaNarratorProps {
  expression?: NarratorExpression;
  talking?: boolean;
  scale?: number;
  flipX?: boolean;
}

/**
 * Karakter kartun laki-laki yang rapih ("Raka" - Host KalaDigital)
 * Gaya vektor bersih: rambut rapi belah samping, kemeja putih + sweater/blazer Teal KalaDigital,
 * pin emas kecil, mata berkedip natural, mulut berbicara otomatis, dan 5 ekspresi dinamis.
 */
export const KalaNarrator: React.FC<KalaNarratorProps> = ({
  expression = 'explaining',
  talking = true,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();

  // Gentle breathing / floating animation
  const bobY = Math.sin(frame * 0.1) * 4;
  const headTilt =
    expression === 'shocked'
      ? Math.sin(frame * 0.35) * 3.5
      : expression === 'warning'
        ? Math.sin(frame * 0.22) * 2.5
        : Math.sin(frame * 0.08) * 2;

  // Natural eye blink every ~3 seconds (90 frames)
  const blinkCycle = frame % 90;
  const isBlinking = blinkCycle >= 84 && blinkCycle <= 87;
  const eyeScaleY = isBlinking ? 0.12 : 1;

  // Lip-sync mouth cycle when talking
  const talkPhase = Math.floor(frame / 4) % 4;
  const mouthOpen = talking ? (talkPhase === 0 ? 4 : talkPhase === 1 ? 11 : talkPhase === 2 ? 7 : 13) : 3;

  // Hand / arm gesture animation
  const armWave = Math.sin(frame * 0.2) * 8;
  const pointerBounce = interpolate(Math.sin(frame * 0.25), [-1, 1], [-6, 6]);

  // Eyebrow offsets by expression
  const leftBrowY =
    expression === 'shocked' ? -9 : expression === 'warning' ? 3 : expression === 'excited' ? -5 : -2;
  const rightBrowY =
    expression === 'shocked' ? -9 : expression === 'warning' ? 3 : expression === 'excited' ? -5 : -2;
  const leftBrowRotate = expression === 'warning' ? 12 : expression === 'shocked' ? -10 : -3;
  const rightBrowRotate = expression === 'warning' ? -12 : expression === 'shocked' ? 10 : 3;

  return (
    <div
      style={{
        width: 340,
        height: 360,
        transform: `translateY(${bobY}px) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(0 18px 28px rgba(4, 28, 35, 0.42))',
      }}
    >
      <svg viewBox="0 0 340 360" width="340" height="360" fill="none">
        <defs>
          <linearGradient id="blazerGrad" x1="170" y1="205" x2="170" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#146377" />
            <stop offset="100%" stopColor={COLORS.primaryDark} />
          </linearGradient>
          <linearGradient id="skinGrad" x1="170" y1="75" x2="170" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FCD9BD" />
            <stop offset="100%" stopColor="#F4BE96" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="170" y1="35" x2="170" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="goldPin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor={COLORS.accent} />
          </linearGradient>
        </defs>

        {/* Subtle circular halo behind character */}
        <circle cx="170" cy="200" r="136" fill={COLORS.primaryLight} fillOpacity="0.18" />
        <circle
          cx="170"
          cy="200"
          r="122"
          stroke={COLORS.accent}
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeDasharray="10 10"
        />

        {/* TORSO / SMART-CASUAL BLAZER */}
        <g>
          {/* Main blazer body */}
          <path
            d="M72 355 C72 268, 108 228, 170 228 C232 228, 268 268, 268 355 Z"
            fill="url(#blazerGrad)"
            stroke="#062128"
            strokeWidth="4"
          />

          {/* Crisp white dress shirt V-neck */}
          <path d="M142 228 L170 292 L198 228 Z" fill={COLORS.white} />

          {/* Clean Gold Tie */}
          <path d="M163 236 L177 236 L174 250 L180 284 L170 295 L160 284 L166 250 Z" fill="url(#goldPin)" />
          <path d="M162 236 L178 236 L175 247 L165 247 Z" fill="#D97706" />

          {/* Shirt Collar Flaps */}
          <path d="M142 225 L168 246 L154 256 L136 234 Z" fill={COLORS.neutralLight} stroke="#CBD5E1" strokeWidth="2" />
          <path d="M198 225 L172 246 L186 256 L204 234 Z" fill={COLORS.neutralLight} stroke="#CBD5E1" strokeWidth="2" />

          {/* Blazer Lapels */}
          <path d="M138 229 L166 294 L145 294 L118 242 Z" fill="#0B3B48" />
          <path d="M202 229 L174 294 L195 294 L222 242 Z" fill="#0B3B48" />

          {/* KalaDigital Gold Lapel Pin (Hourglass diamond spark) */}
          <circle cx="206" cy="272" r="8" fill="url(#goldPin)" />
          <path d="M206 266 L208.5 270.5 L212 272 L208.5 273.5 L206 278 L203.5 273.5 L200 272 L203.5 270.5 Z" fill="#072A33" />

          {/* Pocket Square */}
          <path d="M214 316 L242 316 L236 304 L224 310 L218 303 Z" fill={COLORS.accentBright} />
          <line x1="210" y1="316" x2="246" y2="316" stroke="#062128" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* NECK */}
        <rect x="152" y="198" width="36" height="36" rx="14" fill="#EAB086" />
        <path d="M152 204 Q170 218 188 204 L188 214 Q170 226 152 214 Z" fill="#D4956A" opacity="0.55" />

        {/* HEAD GROUP */}
        <g transform={`rotate(${headTilt} 170 145)`}>
          {/* Ears */}
          <ellipse cx="107" cy="148" rx="13" ry="18" fill="#F2B98F" stroke="#C5885F" strokeWidth="2.5" />
          <ellipse cx="233" cy="148" rx="13" ry="18" fill="#F2B98F" stroke="#C5885F" strokeWidth="2.5" />

          {/* Face shape (friendly clean jawline) */}
          <path
            d="M112 118 C112 80, 138 66, 170 66 C202 66, 228 80, 228 118 L226 156 C224 192, 198 214, 170 214 C142 214, 116 192, 114 156 Z"
            fill="url(#skinGrad)"
            stroke="#C5885F"
            strokeWidth="3"
          />

          {/* Soft Cheek Blush */}
          <ellipse cx="132" cy="166" rx="12" ry="7" fill="#F87171" opacity="0.2" />
          <ellipse cx="208" cy="166" rx="12" ry="7" fill="#F87171" opacity="0.2" />

          {/* Neat Styled Side-Part Hair */}
          <path
            d="M107 128 C103 86, 122 46, 172 44 C214 42, 238 68, 234 126 C228 106, 218 92, 200 88 C184 96, 152 98, 128 88 C117 98, 112 114, 107 128 Z"
            fill="url(#hairGrad)"
            stroke="#020617"
            strokeWidth="3"
          />
          {/* Hair volume & tidy wave highlight */}
          <path
            d="M138 62 C156 52, 186 52, 206 64"
            stroke="#334155"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M126 78 C144 74, 168 78, 184 72"
            stroke="#334155"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Eyebrows */}
          <path
            d="M132 122 Q146 116 159 121"
            stroke="#0F172A"
            strokeWidth="5.5"
            strokeLinecap="round"
            transform={`translate(0 ${leftBrowY}) rotate(${leftBrowRotate} 145 120)`}
          />
          <path
            d="M181 121 Q194 116 208 122"
            stroke="#0F172A"
            strokeWidth="5.5"
            strokeLinecap="round"
            transform={`translate(0 ${rightBrowY}) rotate(${rightBrowRotate} 195 120)`}
          />

          {/* Eyes */}
          <g transform={`translate(145 142) scale(1 ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="11" ry={expression === 'shocked' ? 14 : 11} fill="#FFFFFF" />
            <circle cx="1.5" cy="0" r={expression === 'shocked' ? 6.5 : 6} fill="#0F172A" />
            <circle cx="4" cy="-3" r="2.2" fill="#FFFFFF" />
          </g>
          <g transform={`translate(195 142) scale(1 ${eyeScaleY})`}>
            <ellipse cx="0" cy="0" rx="11" ry={expression === 'shocked' ? 14 : 11} fill="#FFFFFF" />
            <circle cx="-1.5" cy="0" r={expression === 'shocked' ? 6.5 : 6} fill="#0F172A" />
            <circle cx="1.5" cy="-3" r="2.2" fill="#FFFFFF" />
          </g>

          {/* Smart Thin Glasses (gives neat & trustworthy finance-mentor vibe) */}
          <rect
            x="126"
            y="128"
            width="38"
            height="28"
            rx="10"
            stroke="#1E293B"
            strokeWidth="3"
            fill="#FFFFFF"
            fillOpacity="0.1"
          />
          <rect
            x="176"
            y="128"
            width="38"
            height="28"
            rx="10"
            stroke="#1E293B"
            strokeWidth="3"
            fill="#FFFFFF"
            fillOpacity="0.1"
          />
          <line x1="164" y1="141" x2="176" y2="141" stroke="#1E293B" strokeWidth="3" />

          {/* Clean Nose */}
          <path d="M170 148 Q175 160 166 164" stroke="#B77952" strokeWidth="3" strokeLinecap="round" />

          {/* Mouth (expression + lip-sync animated) */}
          {expression === 'shocked' ? (
            <ellipse
              cx="170"
              cy="184"
              rx="11"
              ry={talking ? mouthOpen + 3 : 12}
              fill="#7F1D1D"
              stroke="#991B1B"
              strokeWidth="2.5"
            />
          ) : expression === 'warning' ? (
            <path
              d={`M154 186 Q170 ${178 - mouthOpen * 0.4} 186 186`}
              stroke="#7F1D1D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ) : (
            <g>
              <path
                d={`M152 178 Q170 ${183 + mouthOpen * 1.4} 188 178 Q170 ${178 + mouthOpen * 0.4} 152 178 Z`}
                fill="#7F1D1D"
              />
              <path d="M153 178 Q170 183 187 178" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* EXPRESSIVE HANDS / GESTURES */}
        {expression === 'pointing' && (
          <g transform={`translate(244 ${236 + pointerBounce})`}>
            {/* Raised neat hand pointing upward/right */}
            <rect x="6" y="34" width="32" height="44" rx="14" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2.5" />
            <rect x="14" y="2" width="13" height="40" rx="6.5" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2.5" />
            <circle cx="11" cy="40" r="7" fill="#F2B98F" />
          </g>
        )}

        {expression === 'warning' && (
          <g transform={`translate(240 ${232 + armWave * 0.6})`}>
            {/* Open stop/warning palm */}
            <rect x="6" y="26" width="38" height="42" rx="14" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2.5" />
            <rect x="8" y="4" width="9" height="28" rx="4.5" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2" />
            <rect x="19" y="0" width="9" height="32" rx="4.5" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2" />
            <rect x="30" y="4" width="9" height="28" rx="4.5" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2" />
            {/* Small alert spark */}
            <circle cx="52" cy="8" r="11" fill={COLORS.danger} />
            <text x="52" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
              !
            </text>
          </g>
        )}

        {expression === 'excited' && (
          <g transform={`translate(242 ${234 - Math.abs(armWave) * 0.7})`}>
            {/* Thumbs up! */}
            <rect x="6" y="34" width="34" height="36" rx="12" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2.5" />
            <rect x="12" y="6" width="13" height="34" rx="6.5" fill="url(#skinGrad)" stroke="#C5885F" strokeWidth="2.5" />
            {/* Gold sparkle */}
            <path
              d="M52 12 L55 20 L63 23 L55 26 L52 34 L49 26 L41 23 L49 20 Z"
              fill={COLORS.accentBright}
            />
          </g>
        )}

        {expression === 'shocked' && (
          <g>
            {/* Sweat drop & shock lines */}
            <path d="M242 98 Q250 112 242 118 Q234 112 242 98 Z" fill="#38BDF8" />
            <line x1="78" y1="88" x2="96" y2="100" stroke={COLORS.accentBright} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="72" y1="114" x2="92" y2="118" stroke={COLORS.accentBright} strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};
