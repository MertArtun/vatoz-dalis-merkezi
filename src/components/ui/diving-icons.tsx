import React from 'react';

interface DivingIconProps {
  className?: string;
  size?: number;
}

export const MaskIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M3 10c0-2 2-4 4-4h10c2 0 4 2 4 4v4c0 2-2 4-4 4H7c-2 0-4-2-4-4v-4z" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <circle cx="8" cy="11" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="16" cy="11" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M12 15v3" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const TankIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <rect x="8" y="3" width="8" height="18" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="10" y="1" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M6 8h12" stroke="currentColor" strokeWidth="2"/>
    <path d="M6 12h12" stroke="currentColor" strokeWidth="2"/>
    <path d="M6 16h12" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const FinsIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M4 10c0-1 1-2 2-2h4v6H6c-1 0-2-1-2-2v-2z" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <path 
      d="M10 8h8c2 0 4 2 4 4s-2 4-4 4h-8" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <path d="M14 12h6" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const RegulatorIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M12 6v2" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 16v2" stroke="currentColor" strokeWidth="2"/>
    <path d="M6 12h2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 12h2" stroke="currentColor" strokeWidth="2"/>
    <path d="M2 12h4" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const WeightBeltIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M3 12c6-2 12-2 18 0" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <rect x="6" y="10" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="10.5" y="10" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="15" y="10" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

export const CompassIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M12 3v2" stroke="currentColor" strokeWidth="2"/>
    <path d="M21 12h-2" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 21v-2" stroke="currentColor" strokeWidth="2"/>
    <path d="M3 12h2" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 9l6 3-3 6-6-3z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2"/>
  </svg>
);

export const FlashlightIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <rect x="8" y="6" width="8" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="9" y="4" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M12 18l-3 3" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 18l0 3" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 18l3 3" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const WetsuiteIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M8 2h8v6l-2 2v12h-4V10l-2-2V2z" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <path d="M10 8h4" stroke="currentColor" strokeWidth="2"/>
    <path d="M10 12h4" stroke="currentColor" strokeWidth="2"/>
    <path d="M10 16h4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="4" r="1" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

// Marine Life Icons
export const FishIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M6 12c3-3 9-3 12 0-3 3-9 3-12 0z" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="currentColor" 
      fillOpacity="0.1"
    />
    <path d="M2 12l4-2v4l-4-2z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
    <circle cx="15" cy="12" r="1" fill="currentColor"/>
    <path d="M6 8c2-1 4-1 6 0" stroke="currentColor" strokeWidth="1"/>
    <path d="M6 16c2 1 4 1 6 0" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

export const CoralIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M12 20v-8m-4 4c0-2 1-3 2-4 1 1 2 2 2 4m4-4c0-2-1-3-2-4-1 1-2 2-2 4" 
      stroke="currentColor" 
      strokeWidth="2"
    />
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="16" cy="8" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="6" r="1.5" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="10" cy="11" r="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="14" cy="11" r="1" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

export const TurtleIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <ellipse cx="12" cy="13" rx="6" ry="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
    <ellipse cx="6" cy="11" rx="2" ry="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <ellipse cx="18" cy="11" rx="2" ry="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <ellipse cx="8" cy="17" rx="1.5" ry="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <ellipse cx="16" cy="17" rx="1.5" ry="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="11" cy="8" r="0.5" fill="currentColor"/>
    <circle cx="13" cy="8" r="0.5" fill="currentColor"/>
  </svg>
);

export const OctopusIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M8 12c-1 2-2 4-1 6" stroke="currentColor" strokeWidth="2"/>
    <path d="M10 12c0 2-0.5 4 0 6" stroke="currentColor" strokeWidth="2"/>
    <path d="M14 12c0 2 0.5 4 0 6" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 12c1 2 2 4 1 6" stroke="currentColor" strokeWidth="2"/>
    <path d="M6 10c-2 1-3 3-2 5" stroke="currentColor" strokeWidth="2"/>
    <path d="M18 10c2 1 3 3 2 5" stroke="currentColor" strokeWidth="2"/>
    <circle cx="10.5" cy="7" r="0.5" fill="currentColor"/>
    <circle cx="13.5" cy="7" r="0.5" fill="currentColor"/>
  </svg>
);

export const SeaweedIcon = ({ className = "", size = 24 }: DivingIconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    className={className}
  >
    <path 
      d="M8 20c0-4 1-8 2-12s1-8 2-8 1 4 2 8 2 8 2 12" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <path 
      d="M6 20c0-3 0.5-6 1-9s0.5-6 1-6 0.5 3 1 6 1 6 1 9" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
    <path 
      d="M16 20c0-3-0.5-6-1-9s-0.5-6-1-6-0.5 3-1 6-1 6-1 9" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none"
    />
  </svg>
);
