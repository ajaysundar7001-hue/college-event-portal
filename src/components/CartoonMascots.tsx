import React from 'react';
import { MascotId, MascotMood } from '../types';

interface CartoonMascotProps {
  id: MascotId;
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  customSize?: number;
  className?: string;
  animate?: boolean;
  withSpeechBubble?: string;
}

export const MASCOTS_DATA: Record<MascotId, { name: string; title: string; color: string; desc: string }> = {
  tora: {
    name: 'Tora',
    title: 'The Campus Cheer Tiger 🐯',
    color: '#FFDE03',
    desc: 'Brings high energy, announces live event alerts, and leads campus cheers!',
  },
  shiba: {
    name: 'Shiba',
    title: 'The Verification Detective 🐶',
    color: '#FBBF24',
    desc: 'Checks event slots, inspects tickets, and confirms your registration approvals.',
  },
  foxy: {
    name: 'Foxy',
    title: 'The Schedule Master Fox 🦊',
    color: '#FB923C',
    desc: 'Finds hidden lab spots, hackathon tracks, and reminds you before deadlines.',
  },
  penta: {
    name: 'Penta',
    title: 'The Cool Canteen Penguin 🐧',
    color: '#38BDF8',
    desc: 'Manages snack tokens, canteen perks, and campus reward badges.',
  },
  bubu: {
    name: 'Bubu',
    title: 'The Campus Guide Bear 🐻',
    color: '#A78BFA',
    desc: 'Friendly junior guide, answers campus FAQs, and gives daily encouragement.',
  },
};

export const CartoonMascot: React.FC<CartoonMascotProps> = ({
  id,
  mood = 'happy',
  size = 'md',
  customSize,
  className = '',
  animate = true,
  withSpeechBubble,
}) => {
  let dimension = 120;
  if (customSize) dimension = customSize;
  else if (size === 'sm') dimension = 64;
  else if (size === 'md') dimension = 110;
  else if (size === 'lg') dimension = 160;
  else if (size === 'xl') dimension = 220;

  const getAnimationClass = () => {
    if (!animate) return '';
    switch (mood) {
      case 'celebrating':
      case 'excited':
        return 'animate-bounce';
      case 'alert':
        return 'animate-pulse';
      case 'thinking':
        return 'transition-transform duration-300 hover:rotate-6';
      default:
        return 'hover:scale-105 transition-transform duration-200';
    }
  };

  const renderTiger = () => (
    <svg width={dimension} height={dimension} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background shadow glow */}
      <circle cx="100" cy="180" r="45" fill="#000000" opacity="0.15" />
      
      {/* Ears */}
      <circle cx="50" cy="65" r="28" fill="#FF8C00" stroke="#1A1A1A" strokeWidth="6" />
      <circle cx="50" cy="65" r="15" fill="#FFE4E1" stroke="#1A1A1A" strokeWidth="4" />
      <circle cx="150" cy="65" r="28" fill="#FF8C00" stroke="#1A1A1A" strokeWidth="6" />
      <circle cx="150" cy="65" r="15" fill="#FFE4E1" stroke="#1A1A1A" strokeWidth="4" />

      {/* Head */}
      <ellipse cx="100" cy="110" rx="72" ry="62" fill="#FFA500" stroke="#1A1A1A" strokeWidth="7" />
      
      {/* Cheeks Cream Base */}
      <ellipse cx="100" cy="130" rx="50" ry="36" fill="#FFF7ED" stroke="#1A1A1A" strokeWidth="5" />
      
      {/* Tiger Stripes */}
      {/* Forehead */}
      <path d="M100 52 L100 75" stroke="#1A1A1A" strokeWidth="7" strokeLinecap="round" />
      <path d="M85 60 L95 72" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      <path d="M115 60 L105 72" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      {/* Left Cheek Stripes */}
      <path d="M32 105 L52 110" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      <path d="M34 122 L54 122" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      {/* Right Cheek Stripes */}
      <path d="M168 105 L148 110" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      <path d="M166 122 L146 122" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />

      {/* Eyes based on mood */}
      {mood === 'celebrating' || mood === 'excited' ? (
        <>
          {/* Happy Arched Eyes */}
          <path d="M68 98 Q78 82 88 98" stroke="#1A1A1A" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M112 98 Q122 82 132 98" stroke="#1A1A1A" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="62" cy="120" r="10" fill="#FF85A2" />
          <circle cx="138" cy="120" r="10" fill="#FF85A2" />
        </>
      ) : mood === 'alert' ? (
        <>
          {/* Wide Alert Eyes */}
          <circle cx="78" cy="98" r="15" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />
          <circle cx="78" cy="98" r="7" fill="#1A1A1A" />
          <circle cx="81" cy="94" r="3" fill="#FFFFFF" />
          <circle cx="122" cy="98" r="15" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />
          <circle cx="122" cy="98" r="7" fill="#1A1A1A" />
          <circle cx="125" cy="94" r="3" fill="#FFFFFF" />
        </>
      ) : mood === 'wink' ? (
        <>
          <path d="M68 98 Q78 82 88 98" stroke="#1A1A1A" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="122" cy="98" r="13" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />
          <circle cx="122" cy="98" r="6" fill="#1A1A1A" />
          <circle cx="124" cy="95" r="2.5" fill="#FFFFFF" />
        </>
      ) : (
        <>
          {/* Big Big Eyes with Highlights */}
          <circle cx="78" cy="98" r="14" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />
          <circle cx="78" cy="98" r="7" fill="#1A1A1A" />
          <circle cx="81" cy="94" r="3.5" fill="#FFFFFF" />
          <circle cx="122" cy="98" r="14" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />
          <circle cx="122" cy="98" r="7" fill="#1A1A1A" />
          <circle cx="125" cy="94" r="3.5" fill="#FFFFFF" />
          {/* Cute Rosy Cheeks */}
          <circle cx="60" cy="120" r="9" fill="#FF85A2" opacity="0.8" />
          <circle cx="140" cy="120" r="9" fill="#FF85A2" opacity="0.8" />
        </>
      )}

      {/* Nose */}
      <polygon points="92,118 108,118 100,128" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="3.5" />
      
      {/* Mouth */}
      {mood === 'celebrating' || mood === 'excited' ? (
        <path d="M88 132 Q100 156 112 132" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="4.5" />
      ) : mood === 'alert' ? (
        <ellipse cx="100" cy="138" rx="8" ry="10" fill="#1A1A1A" />
      ) : (
        <path d="M92 128 Q100 138 100 132 Q100 138 108 128" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}

      {/* Campus Cap on Head */}
      <path d="M70 54 L130 54 L138 68 L62 68 Z" fill="#00E5FF" stroke="#1A1A1A" strokeWidth="5" />
      <path d="M138 68 C148 68 152 76 142 78 L126 76" stroke="#1A1A1A" strokeWidth="4" fill="#00E5FF" />
      <circle cx="100" cy="50" r="7" fill="#FFDE03" stroke="#1A1A1A" strokeWidth="3" />
    </svg>
  );

  const renderShiba = () => (
    <svg width={dimension} height={dimension} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="180" r="45" fill="#000000" opacity="0.15" />
      
      {/* Pointy Triangular Shiba Ears */}
      <polygon points="40,90 62,35 92,72" fill="#E69500" stroke="#1A1A1A" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="52,80 66,48 84,70" fill="#FFF7ED" stroke="#1A1A1A" strokeWidth="3" />
      
      <polygon points="160,90 138,35 108,72" fill="#E69500" stroke="#1A1A1A" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="148,80 134,48 116,70" fill="#FFF7ED" stroke="#1A1A1A" strokeWidth="3" />

      {/* Head Chubby Oval */}
      <ellipse cx="100" cy="112" rx="72" ry="60" fill="#F59E0B" stroke="#1A1A1A" strokeWidth="7" />

      {/* Shiba White Eyebrow Dots & White Muzzle */}
      <ellipse cx="78" cy="74" rx="8" ry="6" fill="#FFFBEB" />
      <ellipse cx="122" cy="74" rx="8" ry="6" fill="#FFFBEB" />

      <path d="M48 120 C48 160 152 160 152 120 C152 95 130 92 100 92 C70 92 48 95 48 120 Z" fill="#FFFBEB" stroke="#1A1A1A" strokeWidth="5" />

      {/* Eyes */}
      {mood === 'celebrating' ? (
        <>
          <path d="M68 98 Q78 84 88 98" stroke="#1A1A1A" strokeWidth="6.5" strokeLinecap="round" fill="none" />
          <path d="M112 98 Q122 84 132 98" stroke="#1A1A1A" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="78" cy="96" r="12" fill="#1A1A1A" />
          <circle cx="81" cy="92" r="4" fill="#FFFFFF" />
          <circle cx="122" cy="96" r="12" fill="#1A1A1A" />
          <circle cx="125" cy="92" r="4" fill="#FFFFFF" />
        </>
      )}

      {/* Shiba Nose */}
      <ellipse cx="100" cy="116" rx="9" ry="7" fill="#1A1A1A" />

      {/* Mouth with cute tongue or smile */}
      {mood === 'celebrating' || mood === 'excited' ? (
        <>
          <path d="M92 124 Q100 134 108 124" stroke="#1A1A1A" strokeWidth="4" fill="none" />
          <path d="M96 128 C96 142 104 142 104 128 Z" fill="#FF6B8B" stroke="#1A1A1A" strokeWidth="3" />
        </>
      ) : (
        <path d="M90 123 Q100 133 100 126 Q100 133 110 123" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}

      {/* Detective Magnifying Glass / Red Bandana */}
      <path d="M65 156 Q100 185 135 156 L100 188 Z" fill="#EF4444" stroke="#1A1A1A" strokeWidth="4" />
      <circle cx="100" cy="172" r="4" fill="#FFDE03" />

      {/* Detective Loupe prop */}
      <g transform="translate(130, 95) rotate(-15)">
        <circle cx="20" cy="20" r="16" fill="#7FFFD4" fillOpacity="0.6" stroke="#1A1A1A" strokeWidth="4.5" />
        <line x1="32" y1="32" x2="48" y2="48" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
        <path d="M12 16 Q16 12 24 14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );

  const renderFox = () => (
    <svg width={dimension} height={dimension} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="180" r="45" fill="#000000" opacity="0.15" />
      
      {/* Giant Fox Ears with dark tips */}
      <polygon points="35,100 50,22 92,70" fill="#EA580C" stroke="#1A1A1A" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="46,45 50,22 66,38" fill="#1A1A1A" />
      <polygon points="48,85 56,48 80,72" fill="#FFFBEB" stroke="#1A1A1A" strokeWidth="3" />

      <polygon points="165,100 150,22 108,70" fill="#EA580C" stroke="#1A1A1A" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="154,45 150,22 134,38" fill="#1A1A1A" />
      <polygon points="152,85 144,48 120,72" fill="#FFFBEB" stroke="#1A1A1A" strokeWidth="3" />

      {/* Head Diamond / Heart Shape */}
      <path d="M38 100 C38 65 162 65 162 100 C162 135 125 158 100 162 C75 158 38 135 38 100 Z" fill="#F97316" stroke="#1A1A1A" strokeWidth="7" />

      {/* Fluffy White Cheeks */}
      <path d="M38 102 C38 132 80 155 100 160 C120 155 162 132 162 102 C150 115 130 118 118 105 C108 96 100 96 100 96 C100 96 92 96 82 105 C70 118 50 115 38 102 Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />

      {/* Glasses for Smart Fox */}
      <circle cx="75" cy="98" r="18" stroke="#1A1A1A" strokeWidth="5" fill="#E0F2FE" fillOpacity="0.4" />
      <circle cx="125" cy="98" r="18" stroke="#1A1A1A" strokeWidth="5" fill="#E0F2FE" fillOpacity="0.4" />
      <line x1="93" y1="98" x2="107" y2="98" stroke="#1A1A1A" strokeWidth="5" />

      {/* Eyes behind glasses */}
      <circle cx="75" cy="98" r="8" fill="#1A1A1A" />
      <circle cx="78" cy="95" r="3" fill="#FFFFFF" />
      <circle cx="125" cy="98" r="8" fill="#1A1A1A" />
      <circle cx="128" cy="95" r="3" fill="#FFFFFF" />

      {/* Fox Nose */}
      <polygon points="94,136 106,136 100,144" fill="#1A1A1A" />

      {/* Fox Smug/Smart Smile */}
      <path d="M94 147 Q104 154 112 146" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Fluffy tail peeking behind */}
      <path d="M145 130 Q185 110 178 150 Q168 175 142 165 Z" fill="#EA580C" stroke="#1A1A1A" strokeWidth="5" />
      <path d="M178 140 Q180 120 170 116 Q162 130 168 140 Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="3" />
    </svg>
  );

  const renderPenguin = () => (
    <svg width={dimension} height={dimension} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="180" r="45" fill="#000000" opacity="0.15" />
      
      {/* Body / Head Shape */}
      <ellipse cx="100" cy="110" rx="65" ry="68" fill="#1E293B" stroke="#1A1A1A" strokeWidth="7" />

      {/* White Belly & Face Oval */}
      <ellipse cx="100" cy="118" rx="46" ry="52" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" />

      {/* Cute Flippers */}
      <path d="M38 115 Q20 135 30 150 Q45 148 48 128 Z" fill="#1E293B" stroke="#1A1A1A" strokeWidth="5" />
      <path d="M162 115 Q180 135 170 150 Q155 148 152 128 Z" fill="#1E293B" stroke="#1A1A1A" strokeWidth="5" />

      {/* Cute Feet */}
      <ellipse cx="78" cy="172" rx="16" ry="9" fill="#F59E0B" stroke="#1A1A1A" strokeWidth="4" />
      <ellipse cx="122" cy="172" rx="16" ry="9" fill="#F59E0B" stroke="#1A1A1A" strokeWidth="4" />

      {/* Eyes */}
      {mood === 'celebrating' ? (
        <>
          <path d="M72 95 Q82 82 92 95" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M108 95 Q118 82 128 95" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="82" cy="94" r="11" fill="#1A1A1A" />
          <circle cx="85" cy="90" r="4" fill="#FFFFFF" />
          <circle cx="118" cy="94" r="11" fill="#1A1A1A" />
          <circle cx="121" cy="90" r="4" fill="#FFFFFF" />
          <circle cx="68" cy="108" r="7" fill="#FF85A2" opacity="0.8" />
          <circle cx="132" cy="108" r="7" fill="#FF85A2" opacity="0.8" />
        </>
      )}

      {/* Beak */}
      <polygon points="90,105 110,105 100,122" fill="#F59E0B" stroke="#1A1A1A" strokeWidth="4" />

      {/* Chef Hat or Bowtie */}
      <g transform="translate(100, 142)">
        <polygon points="-16,-8 -4,0 -16,8 Z" fill="#EF4444" stroke="#1A1A1A" strokeWidth="3" />
        <polygon points="16,-8 4,0 16,8 Z" fill="#EF4444" stroke="#1A1A1A" strokeWidth="3" />
        <circle cx="0" cy="0" r="6" fill="#FFDE03" stroke="#1A1A1A" strokeWidth="3" />
      </g>
    </svg>
  );

  const renderBear = () => (
    <svg width={dimension} height={dimension} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="180" r="45" fill="#000000" opacity="0.15" />
      
      {/* Round Bear Ears */}
      <circle cx="52" cy="65" r="26" fill="#8B5CF6" stroke="#1A1A1A" strokeWidth="6" />
      <circle cx="52" cy="65" r="14" fill="#DDD6FE" stroke="#1A1A1A" strokeWidth="3.5" />
      
      <circle cx="148" cy="65" r="26" fill="#8B5CF6" stroke="#1A1A1A" strokeWidth="6" />
      <circle cx="148" cy="65" r="14" fill="#DDD6FE" stroke="#1A1A1A" strokeWidth="3.5" />

      {/* Head */}
      <ellipse cx="100" cy="115" rx="70" ry="62" fill="#A78BFA" stroke="#1A1A1A" strokeWidth="7" />

      {/* Snout */}
      <ellipse cx="100" cy="132" rx="36" ry="26" fill="#F5F3FF" stroke="#1A1A1A" strokeWidth="5" />

      {/* Bear Eyes */}
      <circle cx="76" cy="98" r="11" fill="#1A1A1A" />
      <circle cx="79" cy="94" r="3.5" fill="#FFFFFF" />
      <circle cx="124" cy="98" r="11" fill="#1A1A1A" />
      <circle cx="127" cy="94" r="3.5" fill="#FFFFFF" />

      {/* Cheeks */}
      <circle cx="58" cy="116" r="9" fill="#F472B6" opacity="0.8" />
      <circle cx="142" cy="116" r="9" fill="#F472B6" opacity="0.8" />

      {/* Nose */}
      <ellipse cx="100" cy="124" rx="10" ry="8" fill="#1A1A1A" />

      {/* Mouth */}
      <path d="M92 134 Q100 144 108 134" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Little Star Badge */}
      <polygon points="100,45 103,53 111,53 105,58 107,66 100,61 93,66 95,58 89,53 97,53" fill="#FFDE03" stroke="#1A1A1A" strokeWidth="3" />
    </svg>
  );

  const renderCharacter = () => {
    switch (id) {
      case 'tora':
        return renderTiger();
      case 'shiba':
        return renderShiba();
      case 'foxy':
        return renderFox();
      case 'penta':
        return renderPenguin();
      case 'bubu':
        return renderBear();
      default:
        return renderTiger();
    }
  };

  return (
    <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
      {withSpeechBubble && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap bg-white text-black font-bold text-xs sm:text-sm px-3 py-1.5 rounded-2xl border-3 border-black shadow-[3px_3px_0px_#000] animate-bounce">
          {withSpeechBubble}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-black"></div>
        </div>
      )}
      <div className={getAnimationClass()}>
        {renderCharacter()}
      </div>
    </div>
  );
};
