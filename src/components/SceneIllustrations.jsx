import React from 'react';
import { motion } from 'framer-motion';

function TwinkleStars({ color = '#FEF08A' }) {
  return (
    <>
      <motion.circle
        cx="45"
        cy="42"
        r="4"
        fill={color}
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 2.3, repeat: Infinity }}
      />
      <motion.circle
        cx="270"
        cy="55"
        r="5"
        fill={color}
        animate={{ opacity: [1, 0.35, 1], scale: [1, 0.75, 1] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <motion.path
        d="M210 28 L213 36 L221 39 L213 42 L210 50 L207 42 L199 39 L207 36 Z"
        fill={color}
        animate={{ rotate: [0, 20, 0], scale: [0.85, 1.15, 0.85] }}
        transition={{ duration: 3.1, repeat: Infinity }}
        style={{ transformOrigin: '210px 39px' }}
      />
    </>
  );
}

function AlpacaCharacter({ x = 160, y = 135, helmet = true, bounce = false }) {
  const Inner = (
    <g transform={`translate(${x}, ${y})`}>
      {/* Body */}
      <ellipse cx="0" cy="18" rx="28" ry="20" fill="#FFFBEB" stroke="#C4B5FD" strokeWidth="2.5" />
      {/* Neck & Head */}
      <rect x="-13" y="-26" width="26" height="36" rx="13" fill="#FFFBEB" stroke="#C4B5FD" strokeWidth="2.5" />
      {/* Fluffy Ears */}
      <ellipse cx="-10" cy="-32" rx="4.5" ry="9" fill="#FDE68A" stroke="#C4B5FD" strokeWidth="2" />
      <ellipse cx="10" cy="-32" rx="4.5" ry="9" fill="#FDE68A" stroke="#C4B5FD" strokeWidth="2" />
      {/* Face */}
      <circle cx="-6" cy="-14" r="2.6" fill="#3D314A" />
      <circle cx="6" cy="-14" r="2.6" fill="#3D314A" />
      <ellipse cx="0" cy="-8" rx="6" ry="4" fill="#FCE7F3" />
      <path d="M-3 -7 Q0 -4 3 -7" stroke="#3D314A" strokeWidth="1.8" strokeLinecap="round" />
      {/* Spacesuit belt */}
      <rect x="-24" y="14" width="48" height="8" rx="4" fill="#C4B5FD" />
      <circle cx="0" cy="18" r="4" fill="#FEF08A" />
      {/* Legs */}
      <rect x="-18" y="34" width="10" height="14" rx="5" fill="#DDD6FE" />
      <rect x="8" y="34" width="10" height="14" rx="5" fill="#DDD6FE" />
      {/* Bubble Helmet */}
      {helmet && (
        <circle
          cx="0"
          cy="-14"
          r="24"
          fill="#E0F2FE"
          fillOpacity="0.32"
          stroke="#93C5FD"
          strokeWidth="2.5"
        />
      )}
    </g>
  );

  if (!bounce) return Inner;
  return (
    <motion.g
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {Inner}
    </motion.g>
  );
}

function ZebraCharacter({ x = 160, y = 135 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="20" rx="28" ry="18" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="2.5" />
      {/* Stripes */}
      <path d="M-12 6 Q-6 18 -14 32" stroke="#4C1D95" strokeWidth="4" strokeLinecap="round" />
      <path d="M2 4 Q8 18 0 34" stroke="#4C1D95" strokeWidth="4" strokeLinecap="round" />
      <path d="M15 8 Q19 20 12 31" stroke="#4C1D95" strokeWidth="4" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="-20" cy="-8" rx="16" ry="14" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="2.5" />
      <ellipse cx="-28" cy="-4" rx="7" ry="6" fill="#FBCFE8" />
      <circle cx="-21" cy="-11" r="2.5" fill="#3D314A" />
      <path d="M-14 -24 L-10 -16 L-18 -18 Z" fill="#F9A8D4" />
      {/* Rainbow Socks */}
      <rect x="-18" y="34" width="9" height="14" rx="4" fill="#F9A8D4" />
      <rect x="8" y="34" width="9" height="14" rx="4" fill="#6EE7B7" />
    </g>
  );
}

function BearCharacter({ x = 150, y = 140, color = '#E6B17A' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="-18" cy="-24" r="8" fill={color} />
      <circle cx="18" cy="-24" r="8" fill={color} />
      <ellipse cx="0" cy="18" rx="26" ry="22" fill={color} />
      <circle cx="0" cy="-10" r="21" fill={color} />
      <ellipse cx="0" cy="-5" rx="9" ry="7" fill="#FFFBEB" />
      <circle cx="0" cy="-7" r="3" fill="#3D314A" />
      <circle cx="-8" cy="-14" r="2.6" fill="#3D314A" />
      <circle cx="8" cy="-14" r="2.6" fill="#3D314A" />
      <ellipse cx="-12" cy="-8" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.7" />
      <ellipse cx="12" cy="-8" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.7" />
      <path d="M-4 -1 Q0 3 4 -1" stroke="#3D314A" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function BunnyCharacter({ x = 140, y = 145 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="-8" cy="-36" rx="5.5" ry="16" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2" />
      <ellipse cx="8" cy="-36" rx="5.5" ry="16" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2" />
      <ellipse cx="0" cy="16" rx="20" ry="20" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2" />
      <circle cx="0" cy="-12" r="18" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2" />
      <circle cx="-6" cy="-14" r="2.4" fill="#3D314A" />
      <circle cx="6" cy="-14" r="2.4" fill="#3D314A" />
      <circle cx="0" cy="-9" r="2.5" fill="#F472B6" />
      <ellipse cx="-10" cy="-9" rx="3.5" ry="2.2" fill="#FBCFE8" />
      <ellipse cx="10" cy="-9" rx="3.5" ry="2.2" fill="#FBCFE8" />
    </g>
  );
}

function TeapotCharacter({ x = 160, y = 135 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Lid */}
      <ellipse cx="0" cy="-22" rx="16" ry="7" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
      <circle cx="0" cy="-30" r="5" fill="#FEF08A" stroke="#DB2777" strokeWidth="2" />
      {/* Handle & Spout */}
      <path d="M24 -10 C42 -12, 42 18, 22 18" stroke="#F472B6" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M-24 4 C-38 -2, -40 -14, -34 -20" stroke="#F472B6" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Pot Body */}
      <ellipse cx="0" cy="6" rx="28" ry="24" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
      {/* Polka-dot socks */}
      <rect x="-15" y="28" width="9" height="13" rx="4" fill="#DDD6FE" />
      <rect x="6" y="28" width="9" height="13" rx="4" fill="#DDD6FE" />
      <circle cx="-10" cy="34" r="1.8" fill="#EC4899" />
      <circle cx="10" cy="35" r="1.8" fill="#EC4899" />
      {/* Face */}
      <circle cx="-8" cy="2" r="2.6" fill="#3D314A" />
      <circle cx="8" cy="2" r="2.6" fill="#3D314A" />
      <path d="M-5 10 Q0 15 5 10" stroke="#3D314A" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function BouncyBean({ x = 160, y = 125, animateHop = false }) {
  const bean = (
    <g transform={`translate(${x}, ${y})`}>
      {/* Leaf Hat */}
      <path d="M0 -24 C-14 -40, 14 -44, 18 -24 C8 -20, -2 -20, 0 -24 Z" fill="#34D399" stroke="#059669" strokeWidth="2" />
      {/* Bean Body */}
      <ellipse cx="0" cy="0" rx="20" ry="24" fill="#A7F3D0" stroke="#10B981" strokeWidth="2.5" />
      <circle cx="-7" cy="-4" r="2.8" fill="#3D314A" />
      <circle cx="7" cy="-4" r="2.8" fill="#3D314A" />
      <ellipse cx="-11" cy="2" rx="4" ry="2.5" fill="#F9A8D4" />
      <ellipse cx="11" cy="2" rx="4" ry="2.5" fill="#F9A8D4" />
      <path d="M-5 5 Q0 11 5 5" stroke="#3D314A" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );

  if (!animateHop) return bean;
  return (
    <motion.g
      animate={{ y: [0, -24, 0], rotate: [0, -6, 6, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {bean}
    </motion.g>
  );
}

function PaperBoatWithCat({ x = 160, y = 135, bobbing = true }) {
  const boat = (
    <g transform={`translate(${x}, ${y})`}>
      {/* Mast & Dandelion Sail */}
      <line x1="0" y1="-48" x2="0" y2="5" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      <path d="M2 -46 Q32 -28 2 -6 Z" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
      {/* Ginger Cat Captain */}
      <circle cx="-12" cy="-8" r="11" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.8" />
      <path d="M-20 -16 L-16 -24 L-11 -17 Z" fill="#FB923C" />
      <path d="M-11 -17 L-6 -24 L-3 -16 Z" fill="#FB923C" />
      <circle cx="-15" cy="-9" r="1.8" fill="#3D314A" />
      <circle cx="-8" cy="-9" r="1.8" fill="#3D314A" />
      <rect x="-20" y="1" width="16" height="5" rx="2" fill="#F472B6" />
      {/* Origami Paper Boat */}
      <path d="M-42 5 L42 5 L28 24 L-28 24 Z" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-16 5 L0 -12 L16 5 Z" fill="#FEF9C3" stroke="#F59E0B" strokeWidth="2" />
    </g>
  );

  if (!bobbing) return boat;
  return (
    <motion.g
      animate={{ y: [0, -7, 0], rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {boat}
    </motion.g>
  );
}

export default function SceneIllustration({ sceneId = 'alpaca-cover', className = 'w-full h-full' }) {
  // Choose soft backdrop tint based on scene category
  const isSpace = sceneId.startsWith('alpaca');
  const isNight = sceneId.startsWith('pip') || sceneId.startsWith('baker');
  const isSea = sceneId.startsWith('whiskers') || sceneId.startsWith('tadpole');
  const isSky = sceneId.startsWith('bean');
  const isFairy = sceneId.startsWith('lyra');

  const bgGradient = isSpace
    ? ['#312E81', '#5B21B6']
    : isNight
    ? ['#3B2F63', '#6D4C9E']
    : isSea
    ? ['#DBEAFE', '#A7F3D0']
    : isSky
    ? ['#E0F2FE', '#FCE7F3']
    : isFairy
    ? ['#EDE9FE', '#D1FAE5']
    : ['#FFFBEB', '#FCE7F3'];

  const gradId = `grad-${sceneId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 320 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Illustration for ${sceneId}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={bgGradient[0]} />
          <stop offset="100%" stopColor={bgGradient[1]} />
        </linearGradient>
      </defs>

      <rect width="320" height="220" rx="22" fill={`url(#${gradId})`} />

      {/* ---------------- ALPHABET: ASTRONAUT ALPACA ---------------- */}
      {sceneId.startsWith('alpaca') && (
        <>
          <TwinkleStars color="#FEF08A" />
          <circle cx="265" cy="168" r="46" fill="#C4B5FD" opacity="0.5" />
          <ellipse cx="75" cy="182" rx="68" ry="26" fill="#A78BFA" opacity="0.45" />
          {sceneId === 'alpaca-a' || sceneId === 'alpaca-cover' ? (
            <>
              {/* Carrot Rocket */}
              <g transform="translate(235, 110) rotate(-18)">
                <path d="M0 -34 C14 -14, 14 20, 0 32 C-14 20, -14 -14, 0 -34 Z" fill="#FB923C" stroke="#FFFBEB" strokeWidth="2.5" />
                <path d="M-8 -34 Q0 -48 8 -34" stroke="#6EE7B7" strokeWidth="5" strokeLinecap="round" />
                <circle cx="0" cy="-4" r="7" fill="#E0F2FE" stroke="#FFFBEB" strokeWidth="2" />
              </g>
              <AlpacaCharacter x={130} y={128} helmet bounce />
            </>
          ) : sceneId === 'alpaca-b' ? (
            <>
              <ellipse cx="160" cy="185" rx="130" ry="30" fill="#818CF8" />
              <circle cx="115" cy="178" r="11" fill="#6366F1" opacity="0.6" />
              <circle cx="215" cy="182" r="14" fill="#6366F1" opacity="0.6" />
              <AlpacaCharacter x={160} y={118} helmet bounce />
            </>
          ) : sceneId === 'alpaca-c' ? (
            <>
              {/* Comet Cupcake */}
              <motion.g
                animate={{ x: [-8, 8, -8] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <path d="M40 70 L130 55 L120 92 Z" fill="#FDE68A" opacity="0.45" />
                <path d="M180 62 L212 62 L206 88 L186 88 Z" fill="#F9A8D4" />
                <path d="M174 62 Q196 36 218 62 Z" fill="#FFFBEB" />
                <circle cx="196" cy="44" r="5" fill="#F43F5E" />
              </motion.g>
              <AlpacaCharacter x={115} y={136} helmet />
              {/* Green Space Snail */}
              <circle cx="242" cy="158" r="16" fill="#6EE7B7" stroke="#A7F3D0" strokeWidth="3" />
              <circle cx="222" cy="166" r="7" fill="#A7F3D0" />
            </>
          ) : (
            <>
              {/* Stars & Big Dipper */}
              <path
                d="M70 65 L110 55 L145 72 L180 58 L220 50 L245 78 L205 88 L180 58"
                stroke="#FDE047"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <AlpacaCharacter x={160} y={134} helmet={sceneId !== 'alpaca-f'} bounce />
            </>
          )}
        </>
      )}

      {/* ---------------- ALPHABET: ZIGZAG ZEBRA ---------------- */}
      {sceneId.startsWith('zebra') && (
        <>
          <ellipse cx="160" cy="196" rx="145" ry="26" fill="#A7F3D0" />
          <circle cx="272" cy="42" r="22" fill="#FEF08A" />
          {sceneId === 'zebra-w' ? (
            <>
              <ellipse cx="160" cy="160" rx="58" ry="30" fill="#93C5FD" />
              <circle cx="160" cy="135" r="22" fill="#DDD6FE" />
              <path d="M148 148 L152 162 M172 148 L168 162" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
              <circle cx="110" cy="86" r="12" fill="#FFFFFF" fillOpacity="0.65" stroke="#93C5FD" strokeWidth="2" />
              <circle cx="215" cy="72" r="16" fill="#FFFFFF" fillOpacity="0.65" stroke="#F9A8D4" strokeWidth="2" />
            </>
          ) : sceneId === 'zebra-x' ? (
            <>
              {/* Xylophone Bars */}
              <g transform="translate(85, 130)">
                <rect x="0" y="10" width="22" height="44" rx="6" fill="#F9A8D4" />
                <rect x="28" y="14" width="22" height="40" rx="6" fill="#FEF08A" />
                <rect x="56" y="18" width="22" height="36" rx="6" fill="#6EE7B7" />
                <rect x="84" y="22" width="22" height="32" rx="6" fill="#C4B5FD" />
                <rect x="112" y="26" width="22" height="28" rx="6" fill="#93C5FD" />
              </g>
              <ZebraCharacter x={225} y={112} />
            </>
          ) : sceneId === 'zebra-picnic' ? (
            <>
              <rect x="75" y="150" width="170" height="42" rx="10" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2" />
              <path d="M135 162 A18 18 0 0 1 171 162 Z" fill="#FB7185" stroke="#34D399" strokeWidth="4" />
              <ZebraCharacter x={150} y={110} />
            </>
          ) : (
            <ZebraCharacter x={165} y={125} />
          )}
        </>
      )}

      {/* ---------------- COLOURING COVERS ---------------- */}
      {sceneId === 'coloring-garden-cover' && (
        <>
          <ellipse cx="160" cy="195" rx="145" ry="30" fill="#A7F3D0" />
          <circle cx="255" cy="52" r="24" fill="#FEF08A" />
          <path d="M60 120 Q160 35 260 120" stroke="#F9A8D4" strokeWidth="10" strokeLinecap="round" />
          <path d="M74 126 Q160 52 246 126" stroke="#FEF08A" strokeWidth="10" strokeLinecap="round" />
          <path d="M88 132 Q160 68 232 132" stroke="#6EE7B7" strokeWidth="10" strokeLinecap="round" />
          {/* Paint Brush */}
          <g transform="translate(150, 145) rotate(-25)">
            <rect x="-6" y="-25" width="12" height="55" rx="6" fill="#C4B5FD" />
            <path d="M-9 -25 Q0 -45 9 -25 Z" fill="#F472B6" />
          </g>
        </>
      )}

      {sceneId === 'coloring-butterfly-cover' && (
        <>
          <TwinkleStars color="#C4B5FD" />
          <g transform="translate(160, 110)">
            <ellipse cx="-38" cy="-16" rx="34" ry="26" fill="#FBCFE8" stroke="#EC4899" strokeWidth="2.5" />
            <ellipse cx="38" cy="-16" rx="34" ry="26" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="2.5" />
            <ellipse cx="-28" cy="24" rx="24" ry="20" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
            <ellipse cx="28" cy="24" rx="24" ry="20" fill="#A7F3D0" stroke="#10B981" strokeWidth="2.5" />
            <rect x="-6" y="-34" width="12" height="68" rx="6" fill="#6D5D6E" />
          </g>
        </>
      )}

      {/* ---------------- NURSERY RHYMES: TEAPOT ---------------- */}
      {sceneId.startsWith('teapot') && (
        <>
          <rect x="20" y="162" width="280" height="45" rx="14" fill="#FDE68A" />
          <TeapotCharacter x={130} y={128} />
          {/* Teacups */}
          <g transform="translate(225, 148)">
            <path d="M-18 0 L18 0 L13 20 L-13 20 Z" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="2" />
            <path d="M17 4 C25 4, 25 14, 15 14" stroke="#8B5CF6" strokeWidth="3" fill="none" />
          </g>
          {/* Floating Music Notes */}
          <motion.text
            x="215"
            y="65"
            fontSize="26"
            fill="#DB2777"
            animate={{ y: [65, 52, 65] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            ♪
          </motion.text>
          <motion.text
            x="248"
            y="84"
            fontSize="22"
            fill="#7C3AED"
            animate={{ y: [84, 70, 84] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          >
            ♫
          </motion.text>
        </>
      )}

      {/* ---------------- NURSERY RHYMES: TADPOLES ---------------- */}
      {sceneId.startsWith('tadpole') && (
        <>
          <ellipse cx="160" cy="155" rx="135" ry="52" fill="#93C5FD" opacity="0.55" />
          {/* Lilypads */}
          <ellipse cx="95" cy="145" rx="34" ry="14" fill="#6EE7B7" stroke="#10B981" strokeWidth="2" />
          <ellipse cx="220" cy="162" rx="38" ry="15" fill="#A7F3D0" stroke="#10B981" strokeWidth="2" />
          {/* Lotus */}
          <path d="M210 148 Q220 125 230 148 Z" fill="#F9A8D4" />
          {/* Cute Tadpoles */}
          <g transform="translate(130, 165)">
            <circle cx="0" cy="0" r="10" fill="#6D5D6E" />
            <path d="M10 0 Q24 -8 32 2" stroke="#6D5D6E" strokeWidth="4" strokeLinecap="round" />
            <circle cx="-3" cy="-2" r="2" fill="#FFF" />
          </g>
          <g transform="translate(180, 128)">
            <circle cx="0" cy="0" r="9" fill="#7C3AED" />
            <path d="M9 0 Q20 7 28 -2" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-3" cy="-2" r="2" fill="#FFF" />
          </g>
          {/* Dragonfly */}
          <ellipse cx="95" cy="68" rx="16" ry="5" fill="#FBCFE8" />
          <ellipse cx="95" cy="76" rx="14" ry="4" fill="#DDD6FE" />
          <rect x="92" y="62" width="6" height="24" rx="3" fill="#059669" />
        </>
      )}

      {/* ---------------- SHORT STORY: BARNABY'S BLANKET FORT ---------------- */}
      {sceneId.startsWith('barnaby') && (
        <>
          {/* Cozy Room Floor */}
          <rect x="0" y="175" width="320" height="45" fill="#FDE68A" opacity="0.6" />
          {/* Window with raindrops */}
          <rect x="225" y="28" width="62" height="58" rx="10" fill="#DBEAFE" stroke="#C4B5FD" strokeWidth="4" />
          <line x1="256" y1="28" x2="256" y2="86" stroke="#C4B5FD" strokeWidth="3" />
          <line x1="225" y1="57" x2="287" y2="57" stroke="#C4B5FD" strokeWidth="3" />
          {/* Lavender Patchwork Quilt Tent */}
          <path d="M35 180 L130 56 L225 180 Z" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="3" strokeLinejoin="round" />
          <path d="M88 180 L130 105 L172 180 Z" fill="#FFFBEB" />
          {/* Paper Moon Lanterns */}
          <circle cx="80" cy="82" r="7" fill="#FEF08A" />
          <circle cx="130" cy="56" r="8" fill="#FDE047" />
          <circle cx="180" cy="82" r="7" fill="#FEF08A" />
          <BearCharacter x={130} y={145} />
          {sceneId === 'barnaby-4' || sceneId === 'barnaby-5' || sceneId === 'barnaby-6' ? (
            <BunnyCharacter x={245} y={150} />
          ) : null}
        </>
      )}

      {/* ---------------- SHORT STORY: PIP & THE FIREFLY ---------------- */}
      {sceneId.startsWith('pip') && (
        <>
          <TwinkleStars color="#FDE047" />
          <ellipse cx="160" cy="195" rx="150" ry="32" fill="#34D399" opacity="0.35" />
          {/* Ferns & Woods */}
          <path d="M35 190 Q55 120 85 185" stroke="#6EE7B7" strokeWidth="7" strokeLinecap="round" />
          <path d="M250 190 Q275 110 298 185" stroke="#6EE7B7" strokeWidth="7" strokeLinecap="round" />
          <BunnyCharacter x={125} y={144} />
          {/* Glowing Firefly Flick */}
          <motion.g
            animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="215" cy="115" r="22" fill="#FEF08A" opacity="0.35" />
            <circle cx="215" cy="115" r="9" fill="#FDE047" />
            <ellipse cx="209" cy="105" rx="7" ry="4" fill="#FFFFFF" opacity="0.8" />
            <ellipse cx="221" cy="105" rx="7" ry="4" fill="#FFFFFF" opacity="0.8" />
          </motion.g>
        </>
      )}

      {/* ---------------- ANIMATED STORY: BOUNCY BEAN ---------------- */}
      {sceneId.startsWith('bean') && (
        <>
          {/* Fluffy Animated Clouds */}
          <motion.g
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M35 168 H135 C146 168 152 158 148 148 C144 139 134 138 126 141 C120 128 102 124 90 132 C80 124 62 128 56 140 C43 139 32 148 35 168 Z"
              fill="#FFFFFF"
            />
          </motion.g>
          <motion.g
            animate={{ x: [8, -8, 8] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M178 148 H280 C290 148 295 138 290 129 C286 121 275 120 268 123 C262 110 245 106 233 114 C223 107 206 111 200 122 C188 121 175 130 178 148 Z"
              fill="#EDE9FE"
            />
          </motion.g>
          {/* Floating Rainbow Bubbles */}
          <motion.circle
            cx="245"
            cy="68"
            r="14"
            fill="#FBCFE8"
            fillOpacity="0.55"
            stroke="#FFFFFF"
            strokeWidth="2"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.circle
            cx="75"
            cy="62"
            r="10"
            fill="#FEF08A"
            fillOpacity="0.65"
            stroke="#FFFFFF"
            strokeWidth="2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          <BouncyBean x={155} y={118} animateHop />
        </>
      )}

      {/* ---------------- ANIMATED STORY: CAPTAIN WHISKERS ---------------- */}
      {sceneId.startsWith('whiskers') && (
        <>
          <circle cx="255" cy="48" r="22" fill="#FEF08A" />
          {/* Animated Seagull */}
          <motion.path
            d="M65 55 Q80 42 95 55 Q110 42 125 55"
            stroke="#6D5D6E"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          {/* Bobbing Paper Boat */}
          <PaperBoatWithCat x={160} y={138} bobbing />
          {/* Animated Ocean Waves */}
          <motion.path
            d="M-20 165 Q30 152 80 165 T180 165 T280 165 T360 165 V230 H-20 Z"
            fill="#93C5FD"
            opacity="0.7"
            animate={{ x: [0, 18, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-20 178 Q30 166 80 178 T180 178 T280 178 T360 178 V230 H-20 Z"
            fill="#60A5FA"
            opacity="0.55"
            animate={{ x: [0, -18, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* ---------------- FAIRY TALE: PRINCESS LYRA & WILLOW ---------------- */}
      {sceneId.startsWith('lyra') && (
        <>
          <TwinkleStars color="#C4B5FD" />
          <ellipse cx="160" cy="198" rx="150" ry="28" fill="#A7F3D0" />
          {/* Silver Whispering Willow */}
          <path d="M225 188 C222 140, 224 105, 226 82" stroke="#8B5CF6" strokeWidth="12" strokeLinecap="round" />
          <motion.g
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '226px 82px' }}
          >
            <ellipse cx="226" cy="76" rx="56" ry="34" fill="#DDD6FE" />
            <path d="M185 88 Q182 128 188 148" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
            <path d="M210 92 Q208 134 214 156" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
            <path d="M242 92 Q244 134 238 156" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
            <path d="M266 88 Q270 128 262 148" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
          </motion.g>
          {/* Princess Lyra */}
          <g transform="translate(105, 142)">
            <path d="M-20 42 L0 -6 L20 42 Z" fill="#F9A8D4" stroke="#EC4899" strokeWidth="2" />
            <circle cx="0" cy="-16" r="14" fill="#FDE68A" />
            <circle cx="-4" cy="-16" r="2" fill="#3D314A" />
            <circle cx="4" cy="-16" r="2" fill="#3D314A" />
            {/* Wooden Flute */}
            <line x1="6" y1="-10" x2="36" y2="-4" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
          </g>
        </>
      )}

      {/* ---------------- FAIRY TALE: STARLIGHT BAKER ---------------- */}
      {sceneId.startsWith('baker') && (
        <>
          <TwinkleStars color="#FEF08A" />
          {/* Crescent Moon */}
          <path d="M68 38 A22 22 0 1 0 92 68 A17 17 0 1 1 68 38 Z" fill="#FEF08A" />
          {/* Cozy Bakery Cottage */}
          <rect x="88" y="96" width="144" height="92" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <path d="M74 102 L160 48 L246 102 Z" fill="#F9A8D4" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
          {/* Glowing Bakery Window */}
          <rect x="110" y="120" width="46" height="36" rx="8" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Warm Croissant / Brioche */}
          <ellipse cx="133" cy="142" rx="14" ry="8" fill="#F59E0B" />
          {/* Arched Door */}
          <path d="M178 188 V140 A18 18 0 0 1 214 140 V188 Z" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
}
