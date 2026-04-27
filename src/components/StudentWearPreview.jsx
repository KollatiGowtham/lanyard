import { Group, Layer, Stage } from 'react-konva';
import IdCardPreview from './IdCardPreview';
import StudentPortraitArtwork from './studentWear/StudentPortraitArtwork';
import LiveStudentCharacterPreview from './studentWear/LiveStudentCharacterPreview';
import { getAccentColor, getPreviewFrame, PORTRAIT_FRAME_CLASSNAME } from './studentWear/studentWearPreviewUtils';
import { Suspense, useState, useEffect } from 'react';

function LanyardOverlay({ strapSurface }) {
  // This is the old 2D overlay, we keep it as a fallback or if 3D fails
  return (
    <>
      <div
        className="absolute left-[45%] top-[54%] h-[44px] w-[8px] origin-bottom rounded-full border border-white/20 shadow-[0_8px_18px_rgba(15,23,42,0.18)]"
        style={{ background: strapSurface, transform: 'rotate(28deg)' }}
      />
      <div
        className="absolute left-[51.5%] top-[54%] h-[44px] w-[8px] origin-bottom rounded-full border border-white/20 shadow-[0_8px_18px_rgba(15,23,42,0.18)]"
        style={{ background: strapSurface, transform: 'rotate(-28deg)' }}
      />
      <div className="absolute left-1/2 top-[67.5%] h-[14px] w-[24px] -translate-x-1/2 rounded-[6px] border border-slate-300 bg-[linear-gradient(180deg,#f8fafc_0%,#cbd5e1_100%)] shadow-sm" />
      <div className="absolute left-1/2 top-[72%] h-[24px] w-[7px] -translate-x-1/2 rounded-full border border-white/20 shadow-[0_8px_18px_rgba(15,23,42,0.18)]" style={{ background: strapSurface }} />
      <div className="absolute left-1/2 top-[79%] h-[16px] w-[20px] -translate-x-1/2 rounded-full border border-slate-400/60 bg-[linear-gradient(180deg,#ffffff_0%,#cbd5e1_100%)] shadow-sm" />
    </>
  );
}

function LiveBadgeCard({ idCardSize }) {
  const frame = getPreviewFrame(idCardSize);
  const badgeWidth = 110;
  const cardFitScale = badgeWidth / frame.frameWidth;
  const badgeHeight = Math.round(frame.frameHeight * cardFitScale);

  return (
    <div className="card-overlay">
      <div className="card-overlay-body">
        <div className="card-overlay-hook">
          <svg viewBox="0 0 40 78" className="absolute inset-0 h-full w-full">
            <rect x="13" y="8" width="14" height="11" rx="2.2" fill="#0f172a" />
            <rect x="14" y="9" width="12" height="1.7" rx="0.8" fill="rgba(255,255,255,0.35)" />
            <circle cx="20" cy="14" r="2" fill="#0b1220" stroke="rgba(255,255,255,0.2)" strokeWidth="0.4" />
            <rect x="17.5" y="19.5" width="5" height="4.2" rx="0.8" fill="#111827" />
            <line x1="20" y1="24" x2="20" y2="56" stroke="rgba(148,163,184,0.95)" strokeWidth="1.4" />
            <circle cx="20" cy="57.5" r="2.8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.7" />
          </svg>
        </div>

        <div className="card-overlay-card" style={{ height: `${badgeHeight}px` }}>
          <Stage width={badgeWidth} height={badgeHeight} listening={false}>
            <Layer listening={false}>
              <Group
                x={frame.previewOffsetX * cardFitScale}
                y={frame.previewOffsetY * cardFitScale}
                scaleX={frame.cardScale * cardFitScale}
                scaleY={frame.cardScale * cardFitScale}
                listening={false}
              >
                <IdCardPreview isReviewStep={true} forceSide="front" />
              </Group>
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}

export default function StudentWearPreview({ lanyardColor, idCardSize }) {
  const [useEnhancedPreview, setUseEnhancedPreview] = useState(false);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const strapSurface = typeof lanyardColor === 'string' && lanyardColor.trim()
    ? lanyardColor
    : '#5d5fef';
  const accentColor = getAccentColor(lanyardColor);

  // Lazy-load the richer preview and keep a safe fallback for low-end devices.
  useEffect(() => {
    const cpuCores = navigator.hardwareConcurrency ?? 8;
    const memory = navigator.deviceMemory ?? 8;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    setLowPowerMode(cpuCores <= 4 || memory <= 4 || reducedMotion);

    const timer = setTimeout(() => setUseEnhancedPreview(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pointer-events-auto absolute bottom-5 right-5 z-20 w-[336px] max-w-[92vw]">
      <div className="rounded-[28px] border border-white/60 bg-white/88 p-3 shadow-[0_24px_55px_rgba(15,23,42,0.18)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.24em] text-slate-400">Live Wear View</p>
            <p className="mt-1 text-[12px] font-bold text-slate-700">Student Preview</p>
          </div>
          <div
            className="rounded-full border border-white/70 px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] shadow-sm"
            style={{ color: accentColor, background: `${accentColor}16` }}
          >
            3D HD
          </div>
        </div>

        <div className={PORTRAIT_FRAME_CLASSNAME}>
          {useEnhancedPreview && !lowPowerMode ? (
            <Suspense fallback={<StudentPortraitArtwork />}>
              <>
                <LiveStudentCharacterPreview lanyardColor={strapSurface} idCardSize={idCardSize} />
                <LiveBadgeCard idCardSize={idCardSize} />
              </>
            </Suspense>
          ) : (
            <>
              <StudentPortraitArtwork />
              <LanyardOverlay strapSurface={strapSurface} />
              <LiveBadgeCard idCardSize={idCardSize} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
