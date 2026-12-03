import React, { useId } from 'react';
import type { Icon3DProps } from '../../../components/3d/Module3DIcons';

const useSrvUid = (prefix: string) => {
  const raw = useId().replace(/:/g, '');
  return `${prefix}_${raw}`;
};

export const InstantBolt3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('iblt');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="57" rx="18" ry="3.2" fill="#5B21B6" opacity="0.22" />
      <rect x="26" y="7" width="12" height="6" rx="3" fill="#475569" />
      <circle cx="33.5" cy="34.5" r="21" fill="#3B0764" />
      <circle cx="32" cy="33" r="21" fill={`url(#${id}_g)`} />
      <circle cx="32" cy="33" r="15.5" fill="#F5F3FF" />
      <path d="M35 19 L25 34 H32.5 L29 47 L40 31.5 H32.5 Z" fill="#04BB49" />
    </svg>
  );
};

export const GeyserHeater3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('gyh');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_b`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="57" rx="16" ry="3" fill="#0F172A" opacity="0.18" />
      <rect x="23" y="48" width="4" height="7" rx="2" fill="#3B82F6" />
      <rect x="37" y="48" width="4" height="7" rx="2" fill="#EF4444" />
      <rect x="17" y="10" width="30" height="40" rx="12" fill="#94A3B8" transform="translate(1.5, 2)" />
      <rect x="17" y="10" width="30" height="40" rx="12" fill={`url(#${id}_b)`} />
      <rect x="17" y="16" width="30" height="4" fill="#F43F5E" />
      <circle cx="32" cy="32" r="6" fill="#0EA5E9" opacity="0.22" />
      <circle cx="32" cy="32" r="3" fill="#04BB49" />
      <rect x="21" y="23" width="3.5" height="16" rx="1.7" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
};

export const AcUnit3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('acu');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_b`} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="3" fill="#0284C7" opacity="0.16" />
      <rect x="8" y="14" width="48" height="22" rx="7" fill="#64748B" transform="translate(1.5, 2)" />
      <rect x="8" y="14" width="48" height="22" rx="7" fill={`url(#${id}_b)`} />
      <rect x="14" y="28" width="36" height="4.5" rx="2" fill="#1E293B" />
      <circle cx="48" cy="20" r="2.2" fill="#04BB49" />
      <path d="M18 41 Q15 47 18 52 M32 41 Q29 47 32 52 M46 41 Q43 47 46 52" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
};

export const ElectricianTool3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="57" rx="17" ry="3" fill="#B45309" opacity="0.2" />
    {/* Screwdriver Shank */}
    <path d="M35 28 L51 12" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
    <path d="M48 9 L55 11 L53 16 L46 14 Z" fill="#475569" />
    {/* Grip Handle */}
    <path d="M14 49 L32 31" stroke="#B91C1C" strokeWidth="14" strokeLinecap="round" transform="translate(1, 1.5)" />
    <path d="M14 49 L32 31" stroke="#F43F5E" strokeWidth="13" strokeLinecap="round" />
    <path d="M22 41 L28 35" stroke="#FCD34D" strokeWidth="13" strokeLinecap="butt" />
    {/* Bolt Badge */}
    <circle cx="48" cy="45" r="9" fill="#04BB49" />
    <path d="M49.5 39 L44.5 46 H48 L46.5 51 L51.5 44 H48 Z" fill="#FFFFFF" />
  </svg>
);

export const DrillCarpentry3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="57" rx="18" ry="3" fill="#0F766E" opacity="0.2" />
    {/* Bit */}
    <path d="M42 22 H57" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
    {/* Body + Handle */}
    <rect x="24" y="29" width="11" height="21" rx="4" fill="#334155" transform="rotate(10 29 39)" />
    <rect x="19" y="47" width="19" height="7" rx="3" fill="#1E293B" />
    <rect x="12" y="14" width="31" height="17" rx="6" fill="#0F766E" transform="translate(1.5, 1.5)" />
    <rect x="12" y="14" width="31" height="17" rx="6" fill="#14B8A6" />
    <rect x="17" y="18" width="14" height="3.5" rx="1.7" fill="#FFFFFF" opacity="0.55" />
    <circle cx="33" cy="31" r="3" fill="#F43F5E" />
  </svg>
);

export const ApplianceCombo3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="57" rx="21" ry="3.2" fill="#0F172A" opacity="0.18" />
    {/* Fridge Right */}
    <rect x="34" y="11" width="20" height="43" rx="5" fill="#64748B" transform="translate(1.5, 1.5)" />
    <rect x="34" y="11" width="20" height="43" rx="5" fill="#CBD5E1" />
    <path d="M34 27 H54" stroke="#94A3B8" strokeWidth="2" />
    {/* Washer Left */}
    <rect x="10" y="24" width="26" height="30" rx="5" fill="#94A3B8" transform="translate(1.2, 1.5)" />
    <rect x="10" y="24" width="26" height="30" rx="5" fill="#FFFFFF" />
    <circle cx="23" cy="40" r="8" fill="#0284C7" />
    <circle cx="23" cy="40" r="5" fill="#BAE6FD" />
    <circle cx="15" cy="28" r="1.8" fill="#04BB49" />
  </svg>
);

export const SofaClean3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="54" rx="22" ry="3.2" fill="#78350F" opacity="0.18" />
    <rect x="14" y="45" width="5" height="6" rx="2" fill="#78350F" />
    <rect x="45" y="45" width="5" height="6" rx="2" fill="#78350F" />
    {/* Backrest */}
    <rect x="13" y="17" width="38" height="22" rx="8" fill="#B45309" transform="translate(1, 1.5)" />
    <rect x="13" y="17" width="38" height="22" rx="8" fill="#FDE68A" />
    {/* Seat + Arms */}
    <rect x="9" y="28" width="9" height="19" rx="4.5" fill="#F59E0B" />
    <rect x="46" y="28" width="9" height="19" rx="4.5" fill="#F59E0B" />
    <rect x="15" y="34" width="34" height="13" rx="4" fill="#FBBF24" />
    {/* Sparkle Bubble */}
    <circle cx="49" cy="15" r="6.5" fill="#04BB49" />
    <path d="M49 11.5 L50 14 L52.5 15 L50 16 L49 18.5 L48 16 L45.5 15 L48 14 Z" fill="#FFFFFF" />
  </svg>
);

export const KitchenStove3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="56" rx="21" ry="3" fill="#0F172A" opacity="0.18" />
    {/* Chimney Hood */}
    <rect x="27" y="9" width="10" height="9" rx="2" fill="#94A3B8" />
    <path d="M16 24 L24 17 H40 L48 24 Z" fill="#CBD5E1" />
    {/* Cooktop Base */}
    <rect x="10" y="36" width="44" height="16" rx="5" fill="#334155" transform="translate(1.5, 2)" />
    <rect x="10" y="36" width="44" height="16" rx="5" fill="#64748B" />
    <ellipse cx="22" cy="39" rx="6" ry="2.2" fill="#38BDF8" />
    <ellipse cx="42" cy="39" rx="6" ry="2.2" fill="#38BDF8" />
    <circle cx="20" cy="46" r="2.2" fill="#FFFFFF" />
    <circle cx="32" cy="46" r="2.2" fill="#FFFFFF" />
    <circle cx="44" cy="46" r="2.2" fill="#04BB49" />
  </svg>
);

export const BedroomRoom3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="54" rx="22" ry="3.2" fill="#04BB49" opacity="0.18" />
    <rect x="12" y="16" width="40" height="21" rx="6" fill="#027A2F" transform="translate(1.5, 1.5)" />
    <rect x="12" y="16" width="40" height="21" rx="6" fill="#10B981" />
    <rect x="16" y="24" width="14" height="8" rx="3" fill="#FFFFFF" />
    <rect x="34" y="24" width="14" height="8" rx="3" fill="#FFFFFF" />
    <rect x="9" y="32" width="46" height="16" rx="5" fill="#04BB49" />
    <rect x="13" y="48" width="5" height="5" rx="2" fill="#1E293B" />
    <rect x="46" y="48" width="5" height="5" rx="2" fill="#1E293B" />
  </svg>
);

export const FestiveDecor3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="57" rx="16" ry="3" fill="#EA580C" opacity="0.2" />
    <path d="M32 8 V15" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="24" y="14" width="16" height="5" rx="2.5" fill="#B45309" />
    <ellipse cx="33" cy="32" rx="16" ry="15" fill="#C2410C" />
    <ellipse cx="32" cy="31" rx="16" ry="15" fill="#F97316" />
    <ellipse cx="32" cy="31" rx="8" ry="14" fill="#FCD34D" />
    <path d="M32 46 L29 53 M32 46 L35 53 M32 46 V54" stroke="#E11D48" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const VillaHome3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="32" cy="56" rx="21" ry="3.2" fill="#04BB49" opacity="0.18" />
    <rect x="10" y="25" width="44" height="27" rx="5" fill="#027A2F" transform="translate(1.5, 2)" />
    <rect x="10" y="25" width="44" height="27" rx="5" fill="#34D399" />
    <path d="M7 27 L32 10 L57 27 H7 Z" fill="#04BB49" />
    <rect x="18" y="34" width="11" height="18" rx="3" fill="#FFFFFF" />
    <rect x="35" y="34" width="11" height="10" rx="2.5" fill="#FEF08A" />
  </svg>
);

export const VipCrown3D: React.FC<Icon3DProps> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <circle cx="33" cy="33" r="22" fill="#0F172A" />
    <circle cx="32" cy="31" r="22" fill="#1E293B" />
    <circle cx="32" cy="31" r="18" stroke="#FBBF24" strokeWidth="2.2" opacity="0.7" />
    <path d="M18 39 L20 23 L28 30 L32 20 L36 30 L44 23 L46 39 Z" fill="#FBBF24" />
    <rect x="18" y="40" width="28" height="4.5" rx="2" fill="#F59E0B" />
  </svg>
);

export const PromoTicket3D: React.FC<Icon3DProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <path d="M10 20 C10 16.7 12.7 14 16 14 H48 C51.3 14 54 16.7 54 20 V26 C50.5 26 48 28.7 48 32 C48 35.3 50.5 38 54 38 V44 C54 47.3 51.3 50 48 50 H16 C12.7 50 10 47.3 10 44 V38 C13.5 38 16 35.3 16 32 C16 28.7 13.5 26 10 26 Z" fill="#027A2F" transform="translate(1.5, 2)" />
    <path d="M10 20 C10 16.7 12.7 14 16 14 H48 C51.3 14 54 16.7 54 20 V26 C50.5 26 48 28.7 48 32 C48 35.3 50.5 38 54 38 V44 C54 47.3 51.3 50 48 50 H16 C12.7 50 10 47.3 10 44 V38 C13.5 38 16 35.3 16 32 C16 28.7 13.5 26 10 26 Z" fill="#04BB49" />
    <circle cx="25" cy="26" r="3" fill="#FFFFFF" />
    <circle cx="39" cy="38" r="3" fill="#FFFFFF" />
    <path d="M24 39 L40 25" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const CartBasket3D: React.FC<Icon3DProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <ellipse cx="33" cy="56" rx="18" ry="3" fill="#04BB49" opacity="0.2" />
    <path d="M11 16 H18 L24 41 H48 L53 23 H21" stroke="#027A2F" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 23 H53 L48 41 H24 Z" fill="#04BB49" />
    <circle cx="27" cy="49" r="4.5" fill="#1E293B" />
    <circle cx="45" cy="49" r="4.5" fill="#1E293B" />
  </svg>
);

export const PestControl3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('pst');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="57" rx="18" ry="3" fill="#047857" opacity="0.2" />
      {/* Spray canister */}
      <rect x="22" y="18" width="20" height="33" rx="6" fill="#064E3B" transform="translate(1.5, 1.8)" />
      <rect x="22" y="18" width="20" height="33" rx="6" fill={`url(#${id}_g)`} />
      <rect x="26" y="11" width="12" height="7" rx="2.5" fill="#E2E8F0" />
      <path d="M38 14 H48 L52 11 M48 14 L52 17" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
      {/* Shield Emblem */}
      <path d="M32 26 L38 29 V35 C38 39 35.5 41.8 32 43 C28.5 41.8 26 39 26 35 V29 Z" fill="#FFFFFF" opacity="0.92" />
      <path d="M29.5 34.5 L31.3 36.3 L34.8 32.5" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const LaundryBasket3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('lnd');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="3" fill="#0284C7" opacity="0.18" />
      {/* Folded Shirts */}
      <rect x="17" y="17" width="30" height="10" rx="4" fill="#FDE68A" />
      <rect x="20" y="11" width="24" height="9" rx="4" fill="#F472B6" />
      {/* Basket */}
      <path d="M11 26 H53 L48 51 C47.5 53 45.8 54 43.8 54 H20.2 C18.2 54 16.5 53 16 51 Z" fill="#0369A1" transform="translate(1.5, 1.5)" />
      <path d="M11 26 H53 L48 51 C47.5 53 45.8 54 43.8 54 H20.2 C18.2 54 16.5 53 16 51 Z" fill={`url(#${id}_g)`} />
      <rect x="9" y="23" width="46" height="5.5" rx="2.75" fill="#BAE6FD" />
      <circle cx="24" cy="39" r="2.2" fill="#FFFFFF" opacity="0.7" />
      <circle cx="32" cy="39" r="2.2" fill="#FFFFFF" opacity="0.7" />
      <circle cx="40" cy="39" r="2.2" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
};

export const HomeImprove3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('himp');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="3" fill="#B45309" opacity="0.2" />
      {/* L-Square Ruler */}
      <path d="M14 14 H25 V40 H50 V51 H14 Z" fill="#92400E" transform="translate(1.5, 1.8)" />
      <path d="M14 14 H25 V40 H50 V51 H14 Z" fill={`url(#${id}_g)`} />
      <path d="M18 21 H21 M18 28 H21 M18 35 H21 M27 45 V48 M34 45 V48 M41 45 V48" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Wrench Accent */}
      <circle cx="43" cy="24" r="10" fill="#04BB49" />
      <path d="M40 24 L42.5 26.5 L47 21.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const HomeCleanBucket3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('hcb');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_b`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#04BB49" />
        </linearGradient>
        <linearGradient id={`${id}_s`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="3" fill="#04BB49" opacity="0.18" />
      {/* Mop / Brush Handle */}
      <path d="M40 10 L32 30" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
      {/* Foam Bubbles */}
      <circle cx="24" cy="24" r="6" fill="#E0F2FE" />
      <circle cx="33" cy="22" r="5" fill="#BAE6FD" />
      {/* Cleaning Bucket */}
      <path d="M16 26 H48 L43 51 C42.6 53 41 54 39 54 H25 C23 54 21.4 53 21 51 Z" fill="#027A2F" transform="translate(1.5, 1.6)" />
      <path d="M16 26 H48 L43 51 C42.6 53 41 54 39 54 H25 C23 54 21.4 53 21 51 Z" fill={`url(#${id}_b)`} />
      <rect x="14" y="23" width="36" height="5.5" rx="2.75" fill="#A7F3D0" />
      {/* Mini Spray Bottle Badge */}
      <rect x="40" y="34" width="12" height="16" rx="4" fill={`url(#${id}_s)`} />
      <rect x="43" y="29" width="6" height="5" rx="1.5" fill="#FFFFFF" />
      {/* Clean Shine */}
      <path d="M22 33 L24 44" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
};

export const UpiBolt3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('upib');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#04BB49" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="19" ry="3" fill="#04BB49" opacity="0.2" />
      <circle cx="33.5" cy="33.5" r="21" fill="#027A2F" />
      <circle cx="32" cy="32" r="21" fill={`url(#${id}_g)`} />
      <circle cx="32" cy="32" r="15.5" fill="#FFFFFF" opacity="0.94" />
      {/* Dual UPI directional chevrons */}
      <path d="M24 22 L33 32 L24 42" stroke="#F59E0B" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 22 L42 32 L33 42" stroke="#04BB49" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const CreditCard3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('cc3d');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="55" rx="22" ry="3" fill="#0F172A" opacity="0.2" />
      {/* Back Teal Card */}
      <rect x="13" y="13" width="42" height="27" rx="6" fill="#04BB49" transform="rotate(-6 34 26)" />
      {/* Front Navy Metallic Card */}
      <rect x="9" y="21" width="46" height="30" rx="6.5" fill="#020617" transform="translate(1.5, 1.8)" />
      <rect x="9" y="21" width="46" height="30" rx="6.5" fill={`url(#${id}_g)`} />
      {/* Gold EMV Chip */}
      <rect x="15" y="29" width="10" height="7.5" rx="2" fill="#FBBF24" />
      <path d="M18 29 V36.5 M15 32.8 H25" stroke="#B45309" strokeWidth="1" />
      {/* Card Highlight & Circles */}
      <rect x="15" y="42" width="18" height="3" rx="1.5" fill="#94A3B8" opacity="0.7" />
      <circle cx="43" cy="43" r="4" fill="#EF4444" opacity="0.9" />
      <circle cx="47" cy="43" r="4" fill="#F59E0B" opacity="0.88" />
    </svg>
  );
};

export const BankBuilding3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('bnk');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="21" ry="3" fill="#1D4ED8" opacity="0.18" />
      {/* Base Pedestal */}
      <rect x="10" y="45" width="44" height="7" rx="3" fill="#1E40AF" transform="translate(1, 1.4)" />
      <rect x="10" y="45" width="44" height="7" rx="3" fill={`url(#${id}_g)`} />
      {/* Pillars */}
      <rect x="15" y="27" width="6" height="18" rx="2" fill="#E2E8F0" />
      <rect x="29" y="27" width="6" height="18" rx="2" fill="#E2E8F0" />
      <rect x="43" y="27" width="6" height="18" rx="2" fill="#E2E8F0" />
      {/* Pediment Roof */}
      <path d="M9 26 L32 10 L55 26 Z" fill="#1E40AF" transform="translate(1, 1.4)" />
      <path d="M9 26 L32 10 L55 26 Z" fill={`url(#${id}_g)`} />
      <circle cx="32" cy="20" r="3.2" fill="#04BB49" />
    </svg>
  );
};

export const WalletPouch3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('wlt');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="3" fill="#4338CA" opacity="0.2" />
      {/* Back Money Note */}
      <rect x="18" y="13" width="28" height="15" rx="4" fill="#04BB49" transform="rotate(-7 32 20)" />
      {/* Wallet Body */}
      <rect x="10" y="20" width="43" height="31" rx="8" fill="#312E81" transform="translate(1.5, 1.8)" />
      <rect x="10" y="20" width="43" height="31" rx="8" fill={`url(#${id}_g)`} />
      {/* Clasp Flap */}
      <rect x="37" y="30" width="18" height="11" rx="5.5" fill="#1E1B4B" />
      <circle cx="43.5" cy="35.5" r="3" fill="#FBBF24" />
    </svg>
  );
};

export const CashRupee3D: React.FC<Icon3DProps> = ({ size = 28, className = '' }) => {
  const id = useSrvUid('csh');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}_g`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="55" rx="21" ry="3" fill="#047857" opacity="0.2" />
      {/* Back Note */}
      <rect x="14" y="15" width="40" height="24" rx="5" fill="#A7F3D0" transform="rotate(-6 34 27)" />
      {/* Front Note */}
      <rect x="9" y="22" width="45" height="27" rx="5.5" fill="#065F46" transform="translate(1.5, 1.5)" />
      <rect x="9" y="22" width="45" height="27" rx="5.5" fill={`url(#${id}_g)`} />
      <circle cx="31.5" cy="35.5" r="8" fill="#ECFDF5" />
      <path d="M28.5 31.5 H35 M28.5 34.5 H34 M28.5 31.5 C31.5 31.5 33 33 32.5 35 C32 36.8 30 37 28.5 37 L33.5 40.5" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
