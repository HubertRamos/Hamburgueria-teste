import React from 'react';

export function BurgVoidLogoIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top brioche dome */}
      <path
        d="M6 17.5C6 10.5 12.2 6 20 6C27.8 6 34 10.5 34 17.5C34 18.6 33.1 19.5 32 19.5H8C6.9 19.5 6 18.6 6 17.5Z"
        fill="#FD9519"
      />
      {/* Sesame seeds */}
      <ellipse cx="14.5" cy="11.5" rx="1.3" ry="0.8" transform="rotate(-18 14.5 11.5)" fill="#FDF6EE" />
      <ellipse cx="20.5" cy="10" rx="1.3" ry="0.8" fill="#FDF6EE" />
      <ellipse cx="26" cy="12" rx="1.3" ry="0.8" transform="rotate(18 26 12)" fill="#FDF6EE" />
      {/* Patty & cheese layer */}
      <rect x="4.5" y="21.5" width="31" height="4.2" rx="2.1" fill="#FD9519" />
      <path
        d="M6 27.5H34C34 30.8 31.3 33.5 28 33.5H12C8.7 33.5 6 30.8 6 27.5Z"
        fill="#FD9519"
      />
    </svg>
  );
}

export function HeroBrushSplash({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M372 48C418 52 465 92 468 146C470 185 446 218 456 262C466 306 472 356 420 378C362 402 272 404 198 392C136 382 70 364 46 312C22 260 44 194 96 146C148 98 206 72 268 58C310 49 342 45 372 48Z"
        fill="#FD9519"
      />
      <path
        d="M36 332C58 314 96 308 118 326C100 342 62 346 36 332Z"
        fill="#FD9519"
      />
      <path
        d="M424 62C444 46 468 54 470 76C452 84 432 76 424 62Z"
        fill="#FD9519"
      />
    </svg>
  );
}

export function HeroCurvedArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 10C10 38 30 56 58 54C75 53 84 42 75 33C67 25 54 33 59 44C65 57 84 62 103 48"
        stroke="#12212B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M94 43L104 47.5L98.5 58"
        stroke="#12212B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FreshCircleBadgeIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#FD9519" />
      <rect x="11" y="14" width="18" height="3.5" rx="1.75" fill="#FFFFFE" />
      <rect x="10" y="19" width="20" height="3" rx="1.5" fill="#FFFFFE" />
      <path d="M11 23.5H29C29 26 27 28 24.5 28H15.5C13 28 11 26 11 23.5Z" fill="#FFFFFE" />
      <path d="M12 13C12 10.5 15.6 9 20 9C24.4 9 28 10.5 28 13H12Z" fill="#FFFFFE" />
    </svg>
  );
}

export function FlameCircleBadgeIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" stroke="#FD9519" strokeWidth="2" fill="#FDF6EE" />
      <path
        d="M20.5 9.5C20.5 9.5 27.5 15.2 27.5 22C27.5 26.2 24.1 29.5 20 29.5C15.9 29.5 12.5 26.2 12.5 22C12.5 18.2 14.8 15.5 16.5 14C16.5 14 16.8 17.5 18.8 17.5C20.2 17.5 19.6 13.5 20.5 9.5Z"
        fill="#FD9519"
      />
      <path
        d="M20 29.5C18 29.5 16.5 27.9 16.5 25.9C16.5 24 18.2 22.3 20 20.8C21.8 22.3 23.5 24 23.5 25.9C23.5 27.9 22 29.5 20 29.5Z"
        fill="#FDF6EE"
      />
    </svg>
  );
}

export function BenefitIcon({ type, className = 'w-11 h-11' }: { type: 'fresh' | 'delivery' | 'taste' | 'price'; className?: string }) {
  if (type === 'fresh') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M24 38V11" stroke="#12212B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M24 14C20 12 16 14 16 18C20 19 23 17 24 14Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 14C28 12 32 14 32 18C28 19 25 17 24 14Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 22C19 20 14 22 14 27C19 28 23 26 24 22Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 22C29 20 34 22 34 27C29 28 25 26 24 22Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 30C19.5 28 15.5 30 15.5 34.5C20 35.5 23 33.5 24 30Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 30C28.5 28 32.5 30 32.5 34.5C28 35.5 25 33.5 24 30Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'delivery') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="14" cy="34" r="5" fill="#FDF6EE" stroke="#12212B" strokeWidth="2.2" />
        <circle cx="35" cy="34" r="5" fill="#FDF6EE" stroke="#12212B" strokeWidth="2.2" />
        <path d="M10 30C10 25.5 14 23 20 23H27L31 15H36" stroke="#12212B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 23L16 17H9C8 17 7.5 18 7.5 19V25.5C7.5 27.5 9 29 11 29H29C31.5 29 33.5 27 33.5 24.5V22H24L19 23Z" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 13H15" stroke="#FD9519" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M5 17H11" stroke="#FD9519" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'taste') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M11 33L8 16L17.5 23L24 12L30.5 23L40 16L37 33H11Z"
          fill="#FD9519"
          stroke="#12212B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="11" y="34" width="26" height="3.5" rx="1.5" fill="#FD9519" stroke="#12212B" strokeWidth="1.8" />
        <circle cx="8" cy="14" r="2" fill="#12212B" />
        <circle cx="24" cy="10" r="2.2" fill="#12212B" />
        <circle cx="40" cy="14" r="2" fill="#12212B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M25.2 10H36C37.1 10 38 10.9 38 12V22.8C38 23.4 37.8 23.9 37.4 24.3L23.3 38.4C22.5 39.2 21.2 39.2 20.4 38.4L9.6 27.6C8.8 26.8 8.8 25.5 9.6 24.7L23.7 10.6C24.1 10.2 24.6 10 25.2 10Z"
        fill="#FD9519"
        stroke="#12212B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="31.5" cy="16.5" r="2.5" fill="#FDF6EE" stroke="#12212B" strokeWidth="1.8" />
      <path d="M18 25L24 19" stroke="#FFFFFE" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="19" cy="20" r="1.4" fill="#FFFFFE" />
      <circle cx="23" cy="24" r="1.4" fill="#FFFFFE" />
    </svg>
  );
}

export function TornTopDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 52"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 52V28L38 20L76 31L118 16L164 26L208 14L254 27L302 18L348 29L398 15L446 25L494 12L542 26L594 18L640 28L692 14L740 27L788 16L838 28L890 15L940 25L992 14L1042 26L1094 17L1142 28L1196 15L1246 26L1296 16L1348 27L1398 18L1440 25V52H0Z"
        fill="#FD9519"
      />
    </svg>
  );
}
