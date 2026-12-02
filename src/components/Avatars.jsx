import React from 'react';

export const AVATAR_OPTIONS = [
  { id: 'bunny', label: 'Pip Bunny', bg: 'bg-babypink-soft', border: 'border-babypink-rich' },
  { id: 'bear', label: 'Barnaby Bear', bg: 'bg-butter-soft', border: 'border-butter-rich' },
  { id: 'fox', label: 'Fenn Fox', bg: 'bg-lavender-soft', border: 'border-lavender-rich' },
  { id: 'owl', label: 'Ollie Owl', bg: 'bg-mint-soft', border: 'border-mint-rich' },
];

export function AvatarIcon({ avatarId = 'bunny', className = 'w-14 h-14' }) {
  switch (avatarId) {
    case 'bear':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-label="Bear Avatar">
          <circle cx="50" cy="50" r="46" fill="#FEF08A" />
          {/* Ears */}
          <circle cx="27" cy="30" r="13" fill="#D99B66" />
          <circle cx="27" cy="30" r="7" fill="#FDE68A" />
          <circle cx="73" cy="30" r="13" fill="#D99B66" />
          <circle cx="73" cy="30" r="7" fill="#FDE68A" />
          {/* Head */}
          <circle cx="50" cy="55" r="29" fill="#E6B17A" />
          {/* Snout */}
          <ellipse cx="50" cy="63" rx="13" ry="10" fill="#FFFBEB" />
          <ellipse cx="50" cy="59" rx="5" ry="3.5" fill="#5B4031" />
          <path d="M45 66 Q50 70 55 66" stroke="#5B4031" strokeWidth="2.5" strokeLinecap="round" />
          {/* Eyes & Cheeks */}
          <circle cx="38" cy="51" r="3.8" fill="#3D314A" />
          <circle cx="39.2" cy="49.8" r="1.2" fill="#FFF" />
          <circle cx="62" cy="51" r="3.8" fill="#3D314A" />
          <circle cx="63.2" cy="49.8" r="1.2" fill="#FFF" />
          <ellipse cx="32" cy="59" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
          <ellipse cx="68" cy="59" rx="5" ry="3" fill="#F9A8D4" opacity="0.7" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-label="Fox Avatar">
          <circle cx="50" cy="50" r="46" fill="#E6E6FA" />
          {/* Ears */}
          <path d="M22 44 L26 16 L44 34 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 39 L28 23 L38 34 Z" fill="#FFFBEB" />
          <path d="M78 44 L74 16 L56 34 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M74 39 L72 23 L62 34 Z" fill="#FFFBEB" />
          {/* Head */}
          <ellipse cx="50" cy="57" rx="30" ry="25" fill="#FDBA74" />
          {/* White Cheeks */}
          <path d="M21 58 Q36 56 50 78 Q30 78 21 58 Z" fill="#FFFBEB" />
          <path d="M79 58 Q64 56 50 78 Q70 78 79 58 Z" fill="#FFFBEB" />
          {/* Nose & Smile */}
          <circle cx="50" cy="65" r="4" fill="#3D314A" />
          <path d="M45 71 Q50 75 55 71" stroke="#3D314A" strokeWidth="2.2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="38" cy="52" r="3.8" fill="#3D314A" />
          <circle cx="39" cy="50.8" r="1.3" fill="#FFF" />
          <circle cx="62" cy="52" r="3.8" fill="#3D314A" />
          <circle cx="63" cy="50.8" r="1.3" fill="#FFF" />
          <ellipse cx="32" cy="61" rx="4.5" ry="2.8" fill="#F9A8D4" opacity="0.7" />
          <ellipse cx="68" cy="61" rx="4.5" ry="2.8" fill="#F9A8D4" opacity="0.7" />
        </svg>
      );
    case 'owl':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-label="Owl Avatar">
          <circle cx="50" cy="50" r="46" fill="#D1FAE5" />
          {/* Ear Tufts */}
          <path d="M26 32 L34 22 L40 34 Z" fill="#A78BFA" />
          <path d="M74 32 L66 22 L60 34 Z" fill="#A78BFA" />
          {/* Body/Head */}
          <ellipse cx="50" cy="56" rx="28" ry="27" fill="#C4B5FD" />
          <ellipse cx="50" cy="67" rx="18" ry="14" fill="#EDE9FE" />
          {/* Big Owl Eye Circles */}
          <circle cx="38" cy="49" r="12" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="62" cy="49" r="12" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="38" cy="49" r="5.5" fill="#3D314A" />
          <circle cx="40" cy="47" r="2" fill="#FFFFFF" />
          <circle cx="62" cy="49" r="5.5" fill="#3D314A" />
          <circle cx="64" cy="47" r="2" fill="#FFFFFF" />
          {/* Beak */}
          <path d="M46 55 L54 55 L50 63 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Cheeks */}
          <ellipse cx="27" cy="58" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.8" />
          <ellipse cx="73" cy="58" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.8" />
        </svg>
      );
    case 'bunny':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-label="Bunny Avatar">
          <circle cx="50" cy="50" r="46" fill="#FCE7F3" />
          {/* Long Bunny Ears */}
          <ellipse cx="37" cy="27" rx="8" ry="20" transform="rotate(-10 37 27)" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2.5" />
          <ellipse cx="37" cy="28" rx="4" ry="13" transform="rotate(-10 37 28)" fill="#FBCFE8" />
          <ellipse cx="63" cy="27" rx="8" ry="20" transform="rotate(10 63 27)" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2.5" />
          <ellipse cx="63" cy="28" rx="4" ry="13" transform="rotate(10 63 28)" fill="#FBCFE8" />
          {/* Head */}
          <circle cx="50" cy="60" r="26" fill="#FFFFFF" stroke="#F9A8D4" strokeWidth="2.5" />
          {/* Eyes & Nose */}
          <circle cx="40" cy="56" r="3.8" fill="#3D314A" />
          <circle cx="41.2" cy="54.8" r="1.3" fill="#FFF" />
          <circle cx="60" cy="56" r="3.8" fill="#3D314A" />
          <circle cx="61.2" cy="54.8" r="1.3" fill="#FFF" />
          <ellipse cx="50" cy="63" rx="3.5" ry="2.5" fill="#F472B6" />
          <path d="M45 68 Q50 72 55 68" stroke="#3D314A" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="33" cy="64" rx="5" ry="3" fill="#FBCFE8" />
          <ellipse cx="67" cy="64" rx="5" ry="3" fill="#FBCFE8" />
        </svg>
      );
  }
}
