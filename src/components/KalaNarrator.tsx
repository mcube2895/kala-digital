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
 * Karakter kartun laki-laki ("Raka" - Host KalaDigital) — Versi Glow-Up:
 * Ganteng, berwibawa, modern & santai (tanpa kacamata cupu, tanpa dasi/jas kaku):
 * - Rahang tegas & proporsi dewasa-muda yang karismatik
 * - Gaya rambut modern bervolume (textured comma/side-sweep)
 * - Outfit smart-casual santai: jaket/overshirt Deep Teal terbuka + kaos putih crewneck + kalung tipis
 * - Ekspresi mata & alis tajam penuh percaya diri, kedip natural, dan lip-sync halus
 */
export const KalaNarrator: React.FC<KalaNarratorProps> = ({
  expression = 'explaining',
  talking = true,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();

  const bobY = Math.sin(frame * 0.09) * 3.5;
  const headTilt =
    expression === 'shocked'
      ? Math.sin(frame * 0.3) * 2.8
      : expression === 'warning'
        ? Math.sin(frame * 0.2) * 2
        : Math.sin(frame * 0.07) * 1.6;

  // Natural eye blink
  const blinkCycle = frame % 96;
  const isBlinking = blinkCycle >= 91 && blinkCycle <= 94;
  const eyeScaleY = isBlinking ? 0.1 : 1;

  // Smooth lip-sync mouth
  const talkPhase = Math.floor(frame / 4) % 4;
  const mouthOpen = talking
    ? talkPhase === 0
      ? 3
      : talkPhase === 1
        ? 9
        : talkPhase === 2
          ? 6
          : 11
    : 0;

  const gestureBob = interpolate(Math.sin(frame * 0.2), [-1, 1], [-5, 5]);

  // Confident eyebrow posture
  const leftBrowY =
    expression === 'shocked' ? -8 : expression === 'warning' ? 3 : expression === 'excited' ? -4 : -1;
  const rightBrowY =
    expression === 'shocked' ? -8 : expression === 'warning' ? 3 : expression === 'excited' ? -4 : -1;
  const leftBrowRotate = expression === 'warning' ? 11 : expression === 'shocked' ? -7 : 3;
  const rightBrowRotate = expression === 'warning' ? -11 : expression === 'shocked' ? 7 : -3;

  return (
    <div
      style={{
        width: 350,
        height: 375,
        transform: `translateY(${bobY}px) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
        transformOrigin: 'bottom center',
        filter: 'drop-shadow(0 16px 26px rgba(15, 76, 92, 0.24))',
      }}
    >
      <svg viewBox="0 0 350 375" width="350" height="375" fill="none">
        <defs>
          <linearGradient id="overshirtGrad" x1="175" y1="215" x2="175" y2="375" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#146377" />
            <stop offset="100%" stopColor="#093642" />
          </linearGradient>
          <linearGradient id="teeGrad" x1="175" y1="230" x2="175" y2="375" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="skinWarm" x1="175" y1="75" x2="175" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C7A3" />
            <stop offset="100%" stopColor="#E5A97E" />
          </linearGradient>
          <linearGradient id="hairRich" x1="175" y1="30" x2="175" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
        </defs>

        {/* Clean modern soft backdrop ring */}
        <circle cx="175" cy="212" r="136" fill="#0F4C5C" fillOpacity="0.09" />
        <circle cx="175" cy="212" r="118" stroke={COLORS.accent} strokeOpacity="0.45" strokeWidth="2.5" />

        {/* BROAD CONFIDENT SHOULDERS & SMART-CASUAL OUTFIT (Open Overshirt + White Crewneck Tee) */}
        <g>
          {/* Outer Relaxed Deep Teal Overshirt / Jacket */}
          <path
            d="M54 370 C58 278, 96 234, 175 234 C254 234, 292 278, 296 370 Z"
            fill="url(#overshirtGrad)"
            stroke="#06232B"
            strokeWidth="3.5"
          />

          {/* Crisp White Relaxed Crewneck T-Shirt Center */}
          <path
            d="M134 235 L216 235 L212 370 L138 370 Z"
            fill="url(#teeGrad)"
          />
          {/* Crewneck collar rib */}
          <path
            d="M142 238 Q175 266 208 238"
            stroke="#CBD5E1"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Subtle modern minimalist gold chain over tee */}
          <path
            d="M150 245 Q175 280 200 245"
            stroke={COLORS.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />

          {/* Open Overshirt Collar & Lapel Edges */}
          <path
            d="M134 234 L142 370 L118 370 L112 252 Z"
            fill="#0B414F"
            stroke="#06232B"
            strokeWidth="2.5"
          />
          <path
            d="M216 234 L208 370 L232 370 L238 252 Z"
            fill="#0B414F"
            stroke="#06232B"
            strokeWidth="2.5"
          />

          {/* Relaxed Chest Pocket Detail on Overshirt */}
          <rect
            x="228"
            y="296"
            width="38"
            height="42"
            rx="7"
            fill="#0D4B5C"
            stroke="#06232B"
            strokeWidth="2.5"
          />
          <line x1="228" y1="308" x2="266" y2="308" stroke={COLORS.accent} strokeWidth="2.5" />
        </g>

        {/* STRONG NECK + SHADOW */}
        <path d="M152 198 L198 198 L202 244 Q175 258 148 244 Z" fill="#DDA075" />
        <path d="M152 206 Q175 224 198 206 L198 218 Q175 234 152 218 Z" fill="#C48358" opacity="0.55" />

        {/* HEAD GROUP */}
        <g transform={`rotate(${headTilt} 175 148)`}>
          {/* Back hair fade / taper */}
          <path
            d="M112 135 C106 86, 128 46, 175 44 C222 46, 244 86, 238 135 Z"
            fill="#090D16"
          />

          {/* Ears */}
          <path
            d="M115 138 C104 138, 102 162, 114 168"
            fill="#E8AC82"
            stroke="#B97B52"
            strokeWidth="2.5"
          />
          <path
            d="M235 138 C246 138, 248 162, 236 168"
            fill="#E8AC82"
            stroke="#B97B52"
            strokeWidth="2.5"
          />

          {/* Sharp, Handsome Chiseled Jawline */}
          <path
            d="M118 116 C118 78, 142 64, 175 64 C208 64, 232 78, 232 116 L229 158 C227 176, 214 194, 194 206 L175 215 L156 206 C136 194, 123 176, 121 158 Z"
            fill="url(#skinWarm)"
            stroke="#B97B52"
            strokeWidth="2.8"
          />

          {/* Subtle cheekbone / jawline contour shading for authoritative look */}
          <path
            d="M126 168 Q145 194 175 206 Q205 194 224 168"
            stroke="#C8875C"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.35"
            fill="none"
          />

          {/* Stylish Modern Textured Comma-Hair / Undercut */}
          <path
            d="M113 132 C108 92, 122 46, 168 38 C206 32, 244 54, 238 128 C231 108, 224 94, 212 86 C204 102, 188 108, 174 92 C160 110, 140 114, 126 98 C119 108, 116 118, 113 132 Z"
            fill="url(#hairRich)"
            stroke="#020617"
            strokeWidth="2.8"
          />
          {/* Modern swept fringe / comma lock */}
          <path
            d="M148 56 C168 46, 200 48, 220 68"
            stroke="#475569"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M132 76 C150 66, 176 70, 196 64"
            stroke="#334155"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Defined Strong Eyebrows (Authoritative & Confident) */}
          <path
            d="M132 124 L161 127"
            stroke="#0F172A"
            strokeWidth="6.2"
            strokeLinecap="round"
            transform={`translate(0 ${leftBrowY}) rotate(${leftBrowRotate} 146 125)`}
          />
          <path
            d="M189 127 L218 124"
            stroke="#0F172A"
            strokeWidth="6.2"
            strokeLinecap="round"
            transform={`translate(0 ${rightBrowY}) rotate(${rightBrowRotate} 204 125)`}
          />

          {/* Charismatic Sharp Eyes (No nerdy glasses!) */}
          <g transform={`translate(148 143) scale(1 ${eyeScaleY})`}>
            <path
              d={
                expression === 'shocked'
                  ? 'M-12 0 Q0 -13 12 0 Q0 12 -12 0 Z'
                  : 'M-13 1 Q0 -9 13 1 Q0 9 -13 1 Z'
              }
              fill="#FFFFFF"
            />
            <circle cx="1" cy="0.5" r={expression === 'shocked' ? 6 : 5.5} fill="#0F172A" />
            <circle cx="3" cy="-2" r="2" fill="#FFFFFF" />
            {/* Upper eyelid crease */}
            <path d="M-13 -1 Q0 -10 13 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>

          <g transform={`translate(202 143) scale(1 ${eyeScaleY})`}>
            <path
              d={
                expression === 'shocked'
                  ? 'M-12 0 Q0 -13 12 0 Q0 12 -12 0 Z'
                  : 'M-13 1 Q0 -9 13 1 Q0 9 -13 1 Z'
              }
              fill="#FFFFFF"
            />
            <circle cx="-1" cy="0.5" r={expression === 'shocked' ? 6 : 5.5} fill="#0F172A" />
            <circle cx="1.5" cy="-2" r="2" fill="#FFFFFF" />
            <path d="M-13 -1 Q0 -10 13 -1" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>

          {/* Clean Straight Nose Bridge */}
          <path d="M175 138 L178 162 L169 165" stroke="#B07148" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Charismatic Confident Smile / Talking Mouth */}
          {expression === 'shocked' ? (
            <ellipse
              cx="175"
              cy="184"
              rx="10"
              ry={talking ? mouthOpen + 2 : 10}
              fill="#7F1D1D"
              stroke="#991B1B"
              strokeWidth="2.5"
            />
          ) : expression === 'warning' ? (
            <path
              d={`M158 186 Q175 ${180 - mouthOpen * 0.3} 192 185`}
              stroke="#7F1D1D"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          ) : talking && mouthOpen > 3 ? (
            <g>
              <path
                d={`M156 179 Q175 ${183 + mouthOpen * 1.25} 195 178 Q175 ${179 + mouthOpen * 0.3} 156 179 Z`}
                fill="#7F1D1D"
              />
              <path d="M158 179 Q175 183 193 178" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            /* Confident asymmetric smirk */
            <path
              d="M158 182 Q176 190 196 178"
              stroke="#7F1D1D"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>

        {/* RELAXED CONFIDENT HAND GESTURES */}
        {expression === 'pointing' && (
          <g transform={`translate(258 ${246 + gestureBob})`}>
            <rect x="6" y="34" width="32" height="42" rx="14" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2.5" />
            <rect x="14" y="4" width="12" height="38" rx="6" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2.5" />
          </g>
        )}

        {expression === 'warning' && (
          <g transform={`translate(252 ${242 + gestureBob})`}>
            <rect x="6" y="26" width="38" height="42" rx="14" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2.5" />
            <rect x="8" y="4" width="9" height="28" rx="4.5" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2" />
            <rect x="19" y="0" width="9" height="32" rx="4.5" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2" />
            <rect x="30" y="4" width="9" height="28" rx="4.5" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2" />
          </g>
        )}

        {expression === 'excited' && (
          <g transform={`translate(254 ${244 - Math.abs(gestureBob) * 0.7})`}>
            <rect x="6" y="34" width="34" height="36" rx="12" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2.5" />
            <rect x="12" y="6" width="13" height="34" rx="6.5" fill="url(#skinWarm)" stroke="#B97B52" strokeWidth="2.5" />
            <path d="M52 12 L55 20 L63 23 L55 26 L52 34 L49 26 L41 23 L49 20 Z" fill={COLORS.accent} />
          </g>
        )}
      </svg>
    </div>
  );
};
