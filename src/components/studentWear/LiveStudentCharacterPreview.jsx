import { useMemo } from 'react';
import characterStudent from '../../../character/character-showcase-3d/src/assets/student-3d.png';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function tintHex(hex, amount) {
  const clean = hex.replace('#', '');
  const normalized = clean.length === 3 ? clean.split('').map((ch) => `${ch}${ch}`).join('') : clean;
  const num = Number.parseInt(normalized, 16);
  if (Number.isNaN(num)) return '#5d5fef';

  const adjust = (channel) => clamp(Math.round(channel + amount * 255), 0, 255);
  const r = adjust((num >> 16) & 255);
  const g = adjust((num >> 8) & 255);
  const b = adjust(num & 255);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export default function LiveStudentCharacterPreview({ lanyardColor }) {
  const baseColor = typeof lanyardColor === 'string' && lanyardColor.trim() ? lanyardColor : '#5d5fef';
  const leftEdge = useMemo(() => tintHex(baseColor, -0.2), [baseColor]);
  const centerEdge = useMemo(() => tintHex(baseColor, 0.18), [baseColor]);
  const rightEdge = useMemo(() => tintHex(baseColor, -0.24), [baseColor]);

  return (
    <div className="perspective-scene relative h-full w-full overflow-hidden rounded-[24px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.95)_0%,rgba(238,242,247,0.95)_50%,rgba(225,232,242,0.95)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.65)_0%,rgba(255,255,255,0)_34%)]" />

      <div className="absolute inset-0 character-float">
        <div className="absolute inset-0 lanyard-sway pointer-events-none">
          <svg viewBox="0 0 420 600" className="absolute inset-0 z-0 h-full w-full">
          <defs>
            <linearGradient id="live-back-strap" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={leftEdge} />
              <stop offset="50%" stopColor={centerEdge} />
              <stop offset="100%" stopColor={rightEdge} />
            </linearGradient>
            <path id="live-back-arc" d="M 158 220 C 188 162, 232 162, 262 220" />
          </defs>
          <use href="#live-back-arc" stroke="url(#live-back-strap)" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.95" />
          <use href="#live-back-arc" stroke="rgba(255,255,255,0.25)" strokeWidth="1" fill="none" transform="translate(-1,-1)" />
          </svg>
        </div>

        <img
          src={characterStudent}
          alt="Student wearing lanyard and ID card"
          className="absolute left-1/2 top-[9%] z-[1] w-[106%] max-w-none -translate-x-1/2 select-none pointer-events-none"
          draggable={false}
        />

        <div className="absolute inset-0 lanyard-sway pointer-events-none">
          <svg viewBox="0 0 420 600" className="absolute inset-0 z-10 h-full w-full">
            <defs>
              <linearGradient id="live-wear-strap" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={leftEdge} />
                <stop offset="50%" stopColor={centerEdge} />
                <stop offset="100%" stopColor={rightEdge} />
              </linearGradient>
              <path id="live-left-front" d="M 150 230 Q 172 270 206 312" />
              <path id="live-right-front" d="M 270 230 Q 248 270 214 312" />
            </defs>

            <use href="#live-left-front" stroke="url(#live-wear-strap)" strokeWidth="11" fill="none" />
            <use href="#live-right-front" stroke="url(#live-wear-strap)" strokeWidth="11" fill="none" />
            <use href="#live-left-front" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" fill="none" transform="translate(-1,-1)" />
            <use href="#live-right-front" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" fill="none" transform="translate(-1,-1)" />

          </svg>
        </div>
      </div>
    </div>
  );
}
