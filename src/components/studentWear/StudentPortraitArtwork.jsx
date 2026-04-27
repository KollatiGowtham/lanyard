export default function StudentPortraitArtwork() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.45)_24%,rgba(255,255,255,0)_58%)]" />
      <div className="absolute left-1/2 top-3 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,219,188,0.3)_0%,rgba(255,255,255,0.12)_54%,rgba(255,255,255,0)_78%)]" />
      <div className="absolute bottom-0 left-1/2 h-24 w-[150%] -translate-x-1/2 rounded-t-[100%] bg-[linear-gradient(180deg,rgba(148,163,184,0)_0%,rgba(148,163,184,0.08)_38%,rgba(148,163,184,0.18)_100%)]" />

      <svg viewBox="0 0 220 280" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="student-silver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7f2eb" />
            <stop offset="48%" stopColor="#d5cdc0" />
            <stop offset="100%" stopColor="#9a938a" />
          </linearGradient>
          <linearGradient id="student-hair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ba6a3e" />
            <stop offset="100%" stopColor="#8f4826" />
          </linearGradient>
          <linearGradient id="student-skin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe2c3" />
            <stop offset="100%" stopColor="#f4bf8a" />
          </linearGradient>
          <linearGradient id="student-uniform" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e5aa5" />
            <stop offset="100%" stopColor="#103f79" />
          </linearGradient>
          <linearGradient id="student-white" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#eef4fb" />
          </linearGradient>
          <filter id="student-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#8f867d" floodOpacity="0.18" />
          </filter>
        </defs>

        <g filter="url(#student-shadow)">
          <path
            d="M110 34c-24 0-44 19-44 43v20c-10 6-16 16-16 28 0 13 8 24 19 29 2 21 20 38 41 38 21 0 39-17 41-38 11-5 19-16 19-29 0-12-6-22-16-28V77c0-24-20-43-44-43Z"
            fill="url(#student-white)"
            stroke="url(#student-silver)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M110 46c-21 0-38 16-38 36v24c-8 5-13 12-13 22 0 8 4 15 11 20 2 28 18 50 40 50 22 0 38-22 40-50 7-5 11-12 11-20 0-10-5-17-13-22V82c0-20-17-36-38-36Z"
            fill="url(#student-skin)"
            stroke="url(#student-silver)"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M74 84c2-24 18-43 41-43 24 0 42 17 42 39 0 12-2 17-3 19-7-3-17-6-29-6-16 0-35-8-45-22-4 8-10 15-20 20 0-2 0-4 1-7 3-2 7-7 13-18Z"
            fill="url(#student-hair)"
            stroke="#8c4a28"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M81 84c11-6 19-15 24-26 10 15 29 25 51 25 0 6 0 15-1 23-7-4-14-6-23-6-20 0-37-8-51-16Z"
            fill="rgba(255,255,255,0.14)"
          />
          <ellipse cx="82" cy="108" rx="8" ry="10" fill="url(#student-skin)" stroke="url(#student-silver)" strokeWidth="3" />
          <ellipse cx="138" cy="108" rx="8" ry="10" fill="url(#student-skin)" stroke="url(#student-silver)" strokeWidth="3" />
          <circle cx="95" cy="112" r="5.5" fill="#d7d0c5" stroke="#8f867d" strokeWidth="1.8" />
          <circle cx="125" cy="112" r="5.5" fill="#d7d0c5" stroke="#8f867d" strokeWidth="1.8" />
          <path d="M103 129c4 3 10 3 14 0" fill="none" stroke="#d7d0c5" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M99 146c7 5 15 5 22 0" fill="none" stroke="#d7d0c5" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M99 171h22v16l-11 10-11-10Z" fill="url(#student-skin)" stroke="url(#student-silver)" strokeWidth="3" strokeLinejoin="round" />
          <path
            d="M50 270c0-31 10-57 28-72l23-10h18l23 10c18 15 28 41 28 72H50Z"
            fill="url(#student-uniform)"
            stroke="url(#student-silver)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path d="M88 194l22 23 22-23-7 26-15 6-15-6-7-26Z" fill="url(#student-white)" stroke="url(#student-silver)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M101 221l9-7 9 7-4 12h-10l-4-12Z" fill="url(#student-uniform)" stroke="url(#student-silver)" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M69 268v-39" fill="none" stroke="url(#student-silver)" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M151 268v-39" fill="none" stroke="url(#student-silver)" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
}
