import React, { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { playColorFill, playPop } from '../utils/soundEffects';

const PASTEL_PALETTE = [
  { name: 'Baby Pink', hex: '#F9A8D4' },
  { name: 'Lavender', hex: '#C4B5FD' },
  { name: 'Mint Green', hex: '#6EE7B7' },
  { name: 'Butter Yellow', hex: '#FEF08A' },
  { name: 'Sky Blue', hex: '#93C5FD' },
  { name: 'Peach', hex: '#FDBA74' },
  { name: 'Rose Coral', hex: '#FDA4AF' },
  { name: 'Soft White', hex: '#FFFFFF' },
];

export default function ColoringCanvas({
  template = 'cloud-sun',
  savedColors = {},
  muted = false,
  onColorChange,
  onResetPage,
}) {
  const [selectedColor, setSelectedColor] = useState(PASTEL_PALETTE[0].hex);

  const fillOf = (shapeId, fallback = '#FFFFFF') => savedColors[shapeId] || fallback;

  const handleTapShape = (shapeId) => {
    playColorFill(muted);
    onColorChange(shapeId, selectedColor);
  };

  const shapeProps = (shapeId) => ({
    fill: fillOf(shapeId),
    stroke: '#4C3D5C',
    strokeWidth: 2.5,
    strokeLinejoin: 'round',
    className: 'cursor-pointer transition-colors duration-200 hover:opacity-90',
    onClick: () => handleTapShape(shapeId),
  });

  const coloredCount = Object.keys(savedColors).length;

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Interactive SVG Drawing Area */}
      <div className="relative rounded-2xl border-2 border-lavender-mid bg-white p-2 shadow-inner overflow-hidden">
        <svg
          viewBox="0 0 320 220"
          className="w-full h-auto select-none"
          role="img"
          aria-label={`Interactive coloring page: ${template}`}
        >
          {/* 1. CLOUD & SUNSHINE */}
          {template === 'cloud-sun' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('sky')} />
              {/* Rainbow arcs */}
              <path
                d="M40 165 Q160 50 280 165"
                strokeWidth="16"
                fill="none"
                stroke={fillOf('rainbow-outer', '#F8FAFC')}
                className="cursor-pointer"
                onClick={() => handleTapShape('rainbow-outer')}
              />
              <path
                d="M56 165 Q160 68 264 165"
                strokeWidth="14"
                fill="none"
                stroke={fillOf('rainbow-inner', '#F1F5F9')}
                className="cursor-pointer"
                onClick={() => handleTapShape('rainbow-inner')}
              />
              {/* Rolling Hill */}
              <path d="M2 165 Q160 130 318 165 L318 218 L2 218 Z" {...shapeProps('hill')} />
              {/* Sun */}
              <circle cx="258" cy="52" r="24" {...shapeProps('sun')} />
              {/* Sleepy Cloud */}
              <path
                d="M58 102 H164 C178 102 186 91 182 79 C178 68 166 66 156 70 C148 52 126 47 110 58 C98 48 76 54 68 69 C52 68 42 80 58 102 Z"
                {...shapeProps('cloud')}
              />
              <path d="M92 80 Q98 85 104 80" stroke="#4C3D5C" strokeWidth="2.5" fill="none" strokeLinecap="round" className="pointer-events-none" />
              <path d="M126 80 Q132 85 138 80" stroke="#4C3D5C" strokeWidth="2.5" fill="none" strokeLinecap="round" className="pointer-events-none" />
              {/* Raindrops */}
              <path d="M84 114 Q92 126 84 132 Q76 126 84 114 Z" {...shapeProps('drop-1')} />
              <path d="M134 118 Q142 130 134 136 Q126 130 134 118 Z" {...shapeProps('drop-2')} />
            </>
          )}

          {/* 2. TULIP MEADOW */}
          {template === 'tulip-meadow' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('sky')} />
              <path d="M2 145 Q90 115 190 150 T318 140 L318 218 L2 218 Z" {...shapeProps('hill-back')} />
              <path d="M2 170 Q150 140 318 172 L318 218 L2 218 Z" {...shapeProps('hill-front')} />
              {/* Stems & Leaves */}
              <rect x="76" y="128" width="8" height="58" rx="4" {...shapeProps('stem-1')} />
              <rect x="156" y="116" width="8" height="68" rx="4" {...shapeProps('stem-2')} />
              <rect x="236" y="132" width="8" height="54" rx="4" {...shapeProps('stem-3')} />
              {/* Tulips */}
              <path d="M58 102 C58 134, 102 134, 102 102 L90 112 L80 96 L70 112 Z" {...shapeProps('tulip-1')} />
              <path d="M138 88 C138 122, 182 122, 182 88 L170 98 L160 82 L150 98 Z" {...shapeProps('tulip-2')} />
              <path d="M218 106 C218 138, 262 138, 262 106 L250 116 L240 100 L230 116 Z" {...shapeProps('tulip-3')} />
              {/* Butterfly */}
              <ellipse cx="142" cy="48" rx="16" ry="12" {...shapeProps('butterfly-left')} />
              <ellipse cx="176" cy="48" rx="16" ry="12" {...shapeProps('butterfly-right')} />
              <rect x="156" y="36" width="6" height="28" rx="3" fill="#4C3D5C" className="pointer-events-none" />
            </>
          )}

          {/* 3. MUSHROOM COTTAGE */}
          {template === 'mushroom-house' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('sky')} />
              <ellipse cx="160" cy="202" rx="156" ry="32" {...shapeProps('grass')} />
              {/* Chimney & Smoke */}
              <rect x="200" y="64" width="20" height="36" rx="4" {...shapeProps('chimney')} />
              <circle cx="212" cy="44" r="10" {...shapeProps('smoke')} />
              {/* Cottage Wall */}
              <rect x="102" y="114" width="116" height="74" rx="12" {...shapeProps('wall')} />
              {/* Round Door & Window */}
              <path d="M124 188 V150 A18 18 0 0 1 160 150 V188 Z" {...shapeProps('door')} />
              <circle cx="188" cy="148" r="14" {...shapeProps('window')} />
              {/* Mushroom Cap */}
              <path d="M68 120 C68 62, 252 62, 252 120 Z" {...shapeProps('cap')} />
              {/* Polka Dots */}
              <circle cx="116" cy="94" r="11" {...shapeProps('spot-1')} />
              <circle cx="160" cy="80" r="13" {...shapeProps('spot-2')} />
              <circle cx="206" cy="96" r="10" {...shapeProps('spot-3')} />
            </>
          )}

          {/* 4. BUTTERFLY WINGS */}
          {template === 'butterfly-wings' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('bg')} />
              <ellipse cx="112" cy="84" rx="54" ry="38" {...shapeProps('top-left')} />
              <ellipse cx="208" cy="84" rx="54" ry="38" {...shapeProps('top-right')} />
              <ellipse cx="122" cy="146" rx="40" ry="32" {...shapeProps('bottom-left')} />
              <ellipse cx="198" cy="146" rx="40" ry="32" {...shapeProps('bottom-right')} />
              <circle cx="104" cy="82" r="16" {...shapeProps('spot-1')} />
              <circle cx="216" cy="82" r="16" {...shapeProps('spot-2')} />
              <rect x="152" y="56" width="16" height="106" rx="8" {...shapeProps('body')} />
              <path d="M156 56 Q140 30 128 34" stroke="#4C3D5C" strokeWidth="2.5" fill="none" strokeLinecap="round" className="pointer-events-none" />
              <path d="M164 56 Q180 30 192 34" stroke="#4C3D5C" strokeWidth="2.5" fill="none" strokeLinecap="round" className="pointer-events-none" />
            </>
          )}

          {/* 5. TEACUP POND */}
          {template === 'teacup-pond' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('sky')} />
              <ellipse cx="160" cy="160" rx="145" ry="48" {...shapeProps('water')} />
              <ellipse cx="96" cy="156" rx="42" ry="18" {...shapeProps('pad-1')} />
              <ellipse cx="222" cy="166" rx="44" ry="18" {...shapeProps('pad-2')} />
              {/* Lotus Blossom */}
              <path d="M202 158 Q202 126 222 146 Z" {...shapeProps('lotus-left')} />
              <path d="M242 158 Q242 126 222 146 Z" {...shapeProps('lotus-right')} />
              <path d="M210 158 Q222 118 234 158 Z" {...shapeProps('lotus-center')} />
              {/* Pond Frog */}
              <ellipse cx="96" cy="136" rx="22" ry="18" {...shapeProps('frog-body')} />
              <ellipse cx="96" cy="142" rx="12" ry="10" {...shapeProps('frog-belly')} />
              <circle cx="86" cy="118" r="6" fill="#FFFFFF" stroke="#4C3D5C" strokeWidth="2" className="pointer-events-none" />
              <circle cx="106" cy="118" r="6" fill="#FFFFFF" stroke="#4C3D5C" strokeWidth="2" className="pointer-events-none" />
              <circle cx="86" cy="118" r="2.5" fill="#4C3D5C" className="pointer-events-none" />
              <circle cx="106" cy="118" r="2.5" fill="#4C3D5C" className="pointer-events-none" />
            </>
          )}

          {/* 6. STARLIGHT WINDMILL */}
          {template === 'star-windmill' && (
            <>
              <rect x="2" y="2" width="316" height="216" rx="16" {...shapeProps('sky')} />
              <path d="M2 172 Q160 135 318 172 L318 218 L2 218 Z" {...shapeProps('hill')} />
              {/* Windmill Tower */}
              <path d="M128 182 L140 94 L180 94 L192 182 Z" {...shapeProps('tower')} />
              <path d="M134 96 L160 66 L186 96 Z" {...shapeProps('roof')} />
              <path d="M148 182 V152 A12 12 0 0 1 172 152 V182 Z" {...shapeProps('door')} />
              {/* Sails */}
              <rect x="155" y="34" width="10" height="44" rx="4" {...shapeProps('sail-1')} />
              <rect x="155" y="102" width="10" height="44" rx="4" {...shapeProps('sail-2')} />
              <rect x="108" y="85" width="44" height="10" rx="4" {...shapeProps('sail-3')} />
              <rect x="168" y="85" width="44" height="10" rx="4" {...shapeProps('sail-4')} />
              <circle cx="160" cy="90" r="8" fill="#FEF08A" stroke="#4C3D5C" strokeWidth="2.5" className="pointer-events-none" />
              {/* Stars */}
              <path d="M62 34 L66 46 L78 48 L69 56 L71 68 L62 61 L53 68 L55 56 L46 48 L58 46 Z" {...shapeProps('star-1')} />
              <path d="M256 38 L260 50 L272 52 L263 60 L265 72 L256 65 L247 72 L249 60 L240 52 L252 50 Z" {...shapeProps('star-2')} />
            </>
          )}
        </svg>
      </div>

      {/* Pastel Palette Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-cream-warm border-2 border-lavender-soft px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {PASTEL_PALETTE.map((swatch) => {
            const active = selectedColor === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={`Select ${swatch.name} paint`}
                onClick={() => {
                  playPop(muted);
                  setSelectedColor(swatch.hex);
                }}
                style={{ backgroundColor: swatch.hex }}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${
                  active
                    ? 'scale-125 border-cocoa-dark ring-4 ring-lavender-rich/60'
                    : 'border-cocoa-soft/30 hover:scale-110'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-lavender-deep bg-white px-2.5 py-1 rounded-full border border-lavender-mid">
            <Sparkles className="w-3.5 h-3.5" />
            {coloredCount} colored
          </span>
          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onResetPage();
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-cocoa-soft border border-lavender-mid hover:text-babypink-deep"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
}
