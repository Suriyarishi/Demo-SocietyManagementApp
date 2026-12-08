import React, { useState } from 'react';
import {
  GuardCall3D,
  NotificationBell3D,
  ParkingAlert3D,
  VehicleFastag3D,
} from '../../../components/3d/Module3DIcons';

export const PARKING_IMAGE_ASSETS = {
  bayOccupied: '/assets/parking/bay-occupied-1.jpg',
  drivewayBlocked: '/assets/parking/bay-driveway-2.jpg',
  evBayMisuse: '/assets/parking/visitor-ev-bay-3.jpg',
  alert3DEmblem: '/assets/parking/parking-alert-3d.jpg',
} as const;

/**
 * 3D Vector Icon: Plate Scanner Lens (Upper-left lighting, rounded geometry, #04BB49 emerald + slate)
 */
export const PlateScanner3D: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <rect x="8" y="18" width="48" height="28" rx="7" fill="#0F172A" transform="translate(1.5, 2)" opacity="0.2" />
    <rect x="8" y="18" width="48" height="28" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="13" y="25" width="38" height="14" rx="4" fill="#F1F5F9" />
    <rect x="16" y="29" width="22" height="6" rx="2" fill="#334155" />
    <path d="M12 16V12C12 10.3 13.3 9 15 9H21" stroke="#04BB49" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M52 16V12C52 10.3 50.7 9 49 9H43" stroke="#04BB49" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M12 48V52C12 53.7 13.3 55 15 55H21" stroke="#04BB49" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M52 48V52C52 53.7 50.7 55 49 55H43" stroke="#04BB49" strokeWidth="3.2" strokeLinecap="round" />
    <line x1="11" y1="32" x2="53" y2="32" stroke="#0ECD5A" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/**
 * 3D Vector Icon: Evidence Camera Prism (Matches satin white + amber + emerald language)
 */
export const CameraProof3D: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <rect x="8" y="20" width="48" height="32" rx="9" fill="#B45309" transform="translate(1.5, 2)" opacity="0.25" />
    <path d="M22 14C23 11.5 25 10 27.5 10H36.5C39 10 41 11.5 42 14L44 19H20L22 14Z" fill="#D97706" />
    <rect x="8" y="18" width="48" height="33" rx="9" fill="#F59E0B" />
    <circle cx="32" cy="34.5" r="11" fill="#0F172A" />
    <circle cx="32" cy="34.5" r="7.5" fill="#E8FBF0" />
    <circle cx="32" cy="34.5" r="4" fill="#04BB49" />
    <circle cx="29.5" cy="32" r="1.8" fill="#FFFFFF" opacity="0.9" />
    <circle cx="48" cy="25" r="2.2" fill="#FEF3C7" />
  </svg>
);

/**
 * 3D Vector Icon: Reserved Parking Bay Emblem
 */
export const BayMarker3D: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <rect x="10" y="10" width="44" height="44" rx="13" fill="#03963B" transform="translate(1.5, 2)" opacity="0.22" />
    <rect x="10" y="10" width="44" height="44" rx="13" fill="#04BB49" />
    <path
      d="M25 43V21H34.5C39.2 21 42.5 24 42.5 28.5C42.5 33 39.2 36 34.5 36H29.5V43H25ZM29.5 31.8H34.2C36.6 31.8 38 30.4 38 28.5C38 26.6 36.6 25.2 34.2 25.2H29.5V31.8Z"
      fill="#FFFFFF"
    />
  </svg>
);

/**
 * 3D Vector Icon: Wheel Lock Clamp / Security Patrol
 */
export const GuardClamp3D: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M32 10L51 17.5V31.5C51 43.2 42.9 51.8 32 55C21.1 51.8 13 43.2 13 31.5V17.5L32 10Z"
      fill="#991B1B"
      transform="translate(1.5, 2)"
      opacity="0.25"
    />
    <path
      d="M32 10L51 17.5V31.5C51 43.2 42.9 51.8 32 55C21.1 51.8 13 43.2 13 31.5V17.5L32 10Z"
      fill="#DC2626"
    />
    <circle cx="32" cy="31" r="9.5" stroke="#FFFFFF" strokeWidth="3.5" />
    <path d="M25.5 24.5L38.5 37.5" stroke="#FEF08A" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

/**
 * Framed Studio Illustration: Shows generated 3D Parking Emblem with crisp SVG fallback.
 */
export const ParkingAlertStudio3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center ${className}`}>
        <ParkingAlert3D size={24} />
      </div>
    );
  }

  return (
    <div className={`bg-white flex items-center justify-center overflow-hidden ${className}`}>
      <img
        src={PARKING_IMAGE_ASSETS.alert3DEmblem}
        alt="Wrong Parking Notice Alert"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain scale-105 select-none"
      />
    </div>
  );
};

export { GuardCall3D, NotificationBell3D, ParkingAlert3D, VehicleFastag3D };
