import React, { useState } from 'react';
import {
  AmenitiesCoffee3D,
  BellAlert3D,
  CabPass3D,
  CarpentryHammer3D,
  ChefCook3D,
  CleaningSparkle3D,
  DailyHelpHelmet3D,
  DeliveryBox3D,
  DirectoryBook3D,
  DriverWheel3D,
  FamilyUsers3D,
  FlatHome3D,
  ForumChat3D,
  GateHistory3D,
  GuardCall3D,
  HelplinePhone3D,
  LegalAgreement3D,
  MaidBroom3D,
  MaintenanceBill3D,
  MarketplaceStore3D,
  MeterRecharge3D,
  MoverTruck3D,
  NoticesMegaphone3D,
  PaintRoller3D,
  PaymentCard3D,
  PinlessPhone3D,
  PlumbingWrench3D,
  PreApproveGuest3D,
  PrivacyShield3D,
  SearchOrb3D,
  SmartLock3D,
  TicketSla3D,
  UtilityReceipt3D,
  VehicleFastag3D,
  VoiceMic3D,
} from '../../../components/3d/Module3DIcons';
import {
  Clubhouse3D,
  EmergencyBeacon3D,
  ExpressToolbox3D,
  GateBarrier3D,
  ShieldKey3D,
  SmartMeter3D,
} from '../../../components/3d/Vector3DElements';

export const SEARCH_GRAPHIC_ASSETS = {
  conciergeHero: '/assets/search/omni-search-concierge-3d.jpg',
  emptyCompass: '/assets/search/search-empty-3d.jpg',
} as const;

/**
 * Polished 3D Vector Graphic: Isometric emerald radar lens emblem
 * Matches 3d-vector-graphic-icon-generator upper-left lighting & smooth satin bevels.
 */
export const OmniSearchRadar3D: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="searchRadarBase" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#D0F7E0" />
        <stop offset="58%" stopColor="#04BB49" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#03963B" stopOpacity="0.14" />
      </radialGradient>
      <linearGradient id="loupeRim" x1="12" y1="8" x2="46" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="loupeGlass" x1="18" y1="14" x2="40" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E8FBF0" stopOpacity="0.95" />
        <stop offset="65%" stopColor="#0ECD5A" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#04BB49" stopOpacity="0.82" />
      </linearGradient>
      <linearGradient id="loupeHandle" x1="38" y1="38" x2="54" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    <ellipse cx="32" cy="49" rx="22" ry="9" fill="url(#searchRadarBase)" />
    <ellipse cx="32" cy="49" rx="15" ry="5.8" stroke="#04BB49" strokeOpacity="0.45" strokeWidth="1.4" />
    <circle cx="32" cy="49" r="2.6" fill="#04BB49" />

    <path
      d="M40.5 36.5L51.5 47.5C53.2 49.2 53.2 51.9 51.5 53.6C49.8 55.3 47.1 55.3 45.4 53.6L34.4 42.6"
      fill="url(#loupeHandle)"
    />
    <path
      d="M41.2 38.4L49.4 46.6"
      stroke="#94A3B8"
      strokeOpacity="0.55"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <circle cx="28" cy="24" r="16.5" fill="url(#loupeRim)" />
    <circle cx="28" cy="24" r="12.8" fill="#0F172A" />
    <circle cx="28" cy="24" r="11.6" fill="url(#loupeGlass)" />

    <path
      d="M20.5 18.2C22.4 15.8 25.3 14.5 28.4 14.5"
      stroke="#FFFFFF"
      strokeOpacity="0.88"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Polished 3D Vector Graphic: Compass + Loupe for Zero-Result Empty State
 */
export const SearchEmptyCompass3D: React.FC<{ size?: number; className?: string }> = ({
  size = 76,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="compassBody" x1="10" y1="12" x2="48" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="needleEmerald" x1="25" y1="24" x2="35" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0ECD5A" />
        <stop offset="100%" stopColor="#03963B" />
      </linearGradient>
    </defs>

    <ellipse cx="30" cy="65" rx="18" ry="4" fill="#0F172A" fillOpacity="0.09" />
    <ellipse cx="55" cy="65" rx="14" ry="3.5" fill="#0F172A" fillOpacity="0.09" />

    <circle cx="30" cy="40" r="21" fill="url(#compassBody)" stroke="#CBD5E1" strokeWidth="1" />
    <circle cx="30" cy="40" r="16" fill="#F8FAFC" />
    <circle cx="30" cy="27.5" r="1.5" fill="#04BB49" />
    <circle cx="42.5" cy="40" r="1.5" fill="#04BB49" />
    <circle cx="30" cy="52.5" r="1.5" fill="#04BB49" />
    <circle cx="17.5" cy="40" r="1.5" fill="#04BB49" />
    <path d="M35.5 31.5L32.5 42L24.5 48.5L27.5 38L35.5 31.5Z" fill="url(#needleEmerald)" />
    <circle cx="30" cy="40" r="2.2" fill="#FFFFFF" stroke="#03963B" strokeWidth="1.2" />

    <path
      d="M57 50L65 59.5C66.4 61.1 66.2 63.5 64.6 64.9C63 66.3 60.6 66.1 59.2 64.5L51.2 55"
      fill="#1E293B"
    />
    <circle cx="51" cy="41" r="14" fill="#334155" />
    <circle cx="51" cy="41" r="10.2" fill="#E8FBF0" />
    <path
      d="M45 36.5C46.4 34.4 48.8 33.2 51.3 33.2"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Framed visual wrapper that blends bespoke generated 3D artwork with an inline SVG fallback.
 */
export const SearchStudioIllustration: React.FC<{
  variant: 'concierge' | 'empty';
  className?: string;
}> = ({ variant, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const src =
    variant === 'concierge'
      ? SEARCH_GRAPHIC_ASSETS.conciergeHero
      : SEARCH_GRAPHIC_ASSETS.emptyCompass;

  if (failed) {
    return variant === 'concierge' ? (
      <OmniSearchRadar3D size={46} className={className} />
    ) : (
      <SearchEmptyCompass3D size={76} className={className} />
    );
  }

  return (
    <div className={`bg-white flex items-center justify-center overflow-hidden ${className}`}>
      <img
        src={src}
        alt={
          variant === 'concierge'
            ? 'Hunt Lockdoor Universal Search'
            : 'Explore suggestions across modules'
        }
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain scale-105 select-none"
      />
    </div>
  );
};

export type SearchDomainIconKey =
  | 'search'
  | 'services'
  | 'plumbing'
  | 'electrical'
  | 'carpentry'
  | 'cleaning'
  | 'painting'
  | 'packers'
  | 'legal'
  | 'ticket'
  | 'visitor'
  | 'delivery'
  | 'cab'
  | 'gate'
  | 'staff'
  | 'cook'
  | 'maid'
  | 'driver'
  | 'bill'
  | 'meter'
  | 'receipt'
  | 'card'
  | 'notice'
  | 'amenity'
  | 'clubhouse'
  | 'intercom'
  | 'marketplace'
  | 'emergency'
  | 'helpline'
  | 'guard'
  | 'vehicle'
  | 'lock'
  | 'family'
  | 'flat'
  | 'voice'
  | 'forum'
  | 'activity'
  | 'pinless';

export const SearchEntityIcon3D: React.FC<{
  iconKey: SearchDomainIconKey;
  size?: number;
}> = ({ iconKey, size = 24 }) => {
  switch (iconKey) {
    case 'search':
      return <SearchOrb3D size={size} />;
    case 'services':
      return <ExpressToolbox3D size={size} glow={false} />;
    case 'plumbing':
      return <PlumbingWrench3D size={size} />;
    case 'electrical':
      return <ExpressToolbox3D size={size} glow={false} />;
    case 'carpentry':
      return <CarpentryHammer3D size={size} />;
    case 'cleaning':
      return <CleaningSparkle3D size={size} />;
    case 'painting':
      return <PaintRoller3D size={size} />;
    case 'packers':
      return <MoverTruck3D size={size} />;
    case 'legal':
      return <LegalAgreement3D size={size} />;
    case 'ticket':
      return <TicketSla3D size={size} />;
    case 'visitor':
      return <PreApproveGuest3D size={size} />;
    case 'delivery':
      return <DeliveryBox3D size={size} />;
    case 'cab':
      return <CabPass3D size={size} />;
    case 'gate':
      return <GateBarrier3D size={size} glow={false} />;
    case 'staff':
      return <DailyHelpHelmet3D size={size} />;
    case 'cook':
      return <ChefCook3D size={size} />;
    case 'maid':
      return <MaidBroom3D size={size} />;
    case 'driver':
      return <DriverWheel3D size={size} />;
    case 'bill':
      return <MaintenanceBill3D size={size} />;
    case 'meter':
      return <SmartMeter3D size={size} glow={false} />;
    case 'receipt':
      return <UtilityReceipt3D size={size} />;
    case 'card':
      return <PaymentCard3D size={size} />;
    case 'notice':
      return <NoticesMegaphone3D size={size} />;
    case 'amenity':
      return <AmenitiesCoffee3D size={size} />;
    case 'clubhouse':
      return <Clubhouse3D size={size} glow={false} />;
    case 'intercom':
      return <DirectoryBook3D size={size} />;
    case 'marketplace':
      return <MarketplaceStore3D size={size} />;
    case 'emergency':
      return <EmergencyBeacon3D size={size} glow={false} />;
    case 'helpline':
      return <HelplinePhone3D size={size} />;
    case 'guard':
      return <GuardCall3D size={size} />;
    case 'vehicle':
      return <VehicleFastag3D size={size} />;
    case 'lock':
      return <SmartLock3D size={size} />;
    case 'family':
      return <FamilyUsers3D size={size} />;
    case 'flat':
      return <FlatHome3D size={size} />;
    case 'voice':
      return <VoiceMic3D size={size} />;
    case 'forum':
      return <ForumChat3D size={size} />;
    case 'activity':
      return <GateHistory3D size={size} />;
    case 'pinless':
      return <PinlessPhone3D size={size} />;
    default:
      return <ShieldKey3D size={size} glow={false} />;
  }
};
