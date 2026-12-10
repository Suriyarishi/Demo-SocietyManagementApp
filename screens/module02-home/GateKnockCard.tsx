import React, { useEffect, useState } from 'react';
import { XCircle } from 'lucide-react';

export const GATE_KNOCK_ASSETS = {
  guardKiosk: '/assets/gate/guard-kiosk-3d.png',
  verifiedShield: '/assets/gate/verified-shield-3d.png',
} as const;

interface GateKnockCardProps {
  status: 'pending' | 'allowed' | 'denied';
  visitorTitle?: string;
  gateLabel?: string;
  subtitle?: string;
  initialSeconds?: number;
  onExpand: () => void;
  onAllow: () => void;
  onDeny: () => void;
}

/** 3D-shaded crisp vector icon of green delivery scooter with orange parcel box & speed lines */
const CourierScooter3DIcon: React.FC = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0 drop-shadow-[0_2px_4px_rgba(4,187,73,0.22)]"
  >
    <defs>
      <linearGradient id="ldScooterBody" x1="12" y1="14" x2="34" y2="29" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2EE874" />
        <stop offset="55%" stopColor="#04BB49" />
        <stop offset="100%" stopColor="#029238" />
      </linearGradient>
      <linearGradient id="ldParcelBox" x1="13" y1="11" x2="22" y2="19" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>

    {/* Crisp green speed motion lines */}
    <rect x="4" y="16" width="6.5" height="2.2" rx="1.1" fill="#04BB49" />
    <rect x="2.5" y="20" width="8.5" height="2.2" rx="1.1" fill="#1BE066" />
    <rect x="5" y="24" width="6" height="2.2" rx="1.1" fill="#04BB49" />

    {/* Parcel box strapped on rear rack */}
    <rect x="13" y="11.5" width="9" height="7.5" rx="1.6" fill="url(#ldParcelBox)" />
    <rect x="16.2" y="11.5" width="2.4" height="3.2" rx="0.5" fill="#FEF3C7" fillOpacity="0.9" />

    {/* Rear luggage rack & handle */}
    <path
      d="M27.2 14.2L29.5 19.5L32.8 25.5"
      stroke="#028F36"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Handlebar */}
    <rect x="25.4" y="12.5" width="4.4" height="2.2" rx="1.1" fill="#1E293B" />
    {/* Headlight */}
    <circle cx="30.6" cy="17.2" r="2.1" fill="#FDE047" />
    <circle cx="30.6" cy="17.2" r="1.1" fill="#FEF9C3" />

    {/* Scooter sculpted chassis & front shield */}
    <path
      d="M12.5 23.5C12.5 21.1 14.3 19.5 16.9 19.5H23.2C24.8 19.5 25.7 20.6 25.9 22.1L26.5 25.2H27.7C27.9 20.6 28.8 17.5 31.2 17.5C32.8 17.5 34.4 20.8 34.8 25.5C35 27.1 33.8 28.1 32.1 28.1H14.5C13.2 28.1 12.5 26.8 12.5 23.5Z"
      fill="url(#ldScooterBody)"
    />
    {/* Dark seat saddle */}
    <rect x="18" y="18.2" width="6.2" height="2.3" rx="1.1" fill="#1E293B" />

    {/* Subtle top body highlight */}
    <path
      d="M14.5 21.3H22.2"
      stroke="#86EFAC"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />

    {/* Rear & front tires */}
    <circle cx="17" cy="28.3" r="3.6" fill="#1E293B" />
    <circle cx="17" cy="28.3" r="1.45" fill="#E2E8F0" />
    <circle cx="31.3" cy="28.3" r="3.6" fill="#1E293B" />
    <circle cx="31.3" cy="28.3" r="1.45" fill="#E2E8F0" />
  </svg>
);

const EntryDoorArrowIcon: React.FC = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M14 4H18C19.6569 4 21 5.34315 21 7V17C21 18.6569 19.6569 20 18 20H14"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M3 12H15M15 12L11 8M15 12L11 16"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GateKnockCard: React.FC<GateKnockCardProps> = ({
  status,
  visitorTitle = 'Amazon Courier (Sandeep M)',
  gateLabel = 'GATE KNOCK • GATE 1',
  subtitle = 'At Boom Barrier - Packages for Unit 1204',
  initialSeconds = 45,
  onExpand,
  onAllow,
  onDeny,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [kioskFailed, setKioskFailed] = useState<boolean>(false);
  const [shieldFailed, setShieldFailed] = useState<boolean>(false);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (status !== 'pending') return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status]);

  const formattedTimer = `00:${String(secondsLeft).padStart(2, '0')}s`;

  return (
    <section
      aria-label="Gate knock notification"
      className={`relative rounded-[26px] overflow-hidden select-none transition-all duration-200 ${
        status === 'allowed'
          ? 'bg-gradient-to-br from-[#D9FCE8] via-[#F7FFFA] to-[#C8F9DE] dark:from-[#092416] dark:via-[#0B171D] dark:to-[#0A2918] border-[1.75px] border-[#04BB49] shadow-[0_12px_28px_-6px_rgba(4,187,73,0.3)]'
          : status === 'denied'
          ? 'bg-gradient-to-br from-red-50 via-white to-red-50/70 dark:from-[#240B10] dark:via-[#140E14] dark:to-[#1F0B10] border-[1.75px] border-red-500 shadow-[0_12px_28px_-6px_rgba(220,38,38,0.25)]'
          : 'bg-gradient-to-br from-[#D4FCE5] via-[#FAFFFC] to-[#C6F9DD] dark:from-[#091D14] dark:via-[#0B121D] dark:to-[#081A12] border-[1.75px] border-[#4FE08A] dark:border-[#0ECD5A]/75 shadow-[0_10px_26px_-6px_rgba(4,187,73,0.22),0_0_0_2px_rgba(79,224,138,0.16)] hover:shadow-[0_14px_30px_-6px_rgba(4,187,73,0.32),0_0_0_3px_rgba(79,224,138,0.24)]'
      }`}
    >
      {/* Ambient Background Vector Skyline & Flowing Mint Waves (Matching Target Design) */}
      <svg
        viewBox="0 0 360 185"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Top-left & bottom-left soft curved mint aura */}
        <path
          d="M0 0H145C110 42 52 58 0 112V0Z"
          fill="#8BF0B6"
          fillOpacity="0.32"
        />
        {/* Subtle left residential towers silhouette */}
        <g fill="#04BB49" fillOpacity="0.09">
          <rect x="14" y="20" width="18" height="84" rx="2" />
          <rect x="36" y="32" width="22" height="74" rx="2" />
          <rect x="62" y="12" width="20" height="94" rx="2" />
          <rect x="86" y="40" width="16" height="66" rx="2" />
        </g>
        {/* Soft flowing bottom-right & bottom mint waves */}
        <path
          d="M0 114C62 98 110 128 175 135C245 142 302 104 360 88V185H0V114Z"
          fill="#6AEAA0"
          fillOpacity="0.22"
        />
        <path
          d="M0 144C76 154 142 128 218 136C282 142 326 122 360 110V185H0V144Z"
          fill="#04BB49"
          fillOpacity="0.13"
        />
        {/* Crisp white center luminance for sharp typography */}
        <ellipse cx="218" cy="70" rx="145" ry="64" fill="#FFFFFF" fillOpacity="0.72" className="dark:opacity-0" />
      </svg>

      {/* Main Content Foreground */}
      <div className="relative z-10 px-3 pt-3 pb-3 flex flex-col gap-2.5">
        {/* Top Row Button: Left 3D Guard Kiosk + Right Info & Courier Scooter Icon */}
        <button
          type="button"
          onClick={onExpand}
          aria-label="Open full-screen gate knock approval view"
          className="w-full text-left flex items-center gap-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04BB49] cursor-pointer group"
        >
          {/* 3D Guard Kiosk PNG Vector Cutout */}
          <div className="w-[98px] sm:w-[106px] shrink-0 flex items-end justify-center pt-0.5 group-hover:scale-[1.03] transition-transform">
            {!kioskFailed ? (
              <img
                src={GATE_KNOCK_ASSETS.guardKiosk}
                alt="Gate 1 Guard Kiosk and Boom Barrier"
                onError={() => setKioskFailed(true)}
                className="w-full h-auto max-h-[84px] object-contain drop-shadow-[0_6px_10px_rgba(4,120,60,0.22)] select-none"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-[#E0FFE9] border border-[#BDEBD9] flex items-center justify-center text-[#04BB49] font-extrabold text-xs">
                GATE 1
              </div>
            )}
          </div>

          {/* Right Info Block */}
          <div className="min-w-0 flex-1 flex flex-col gap-1.5">
            {/* Header Row: Shield + GATE KNOCK • GATE 1 + Elevated White Timer Pill */}
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                {!shieldFailed ? (
                  <img
                    src={GATE_KNOCK_ASSETS.verifiedShield}
                    alt=""
                    onError={() => setShieldFailed(true)}
                    className="w-[17px] h-[18px] object-contain shrink-0 drop-shadow-xs select-none"
                  />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#04BB49] shrink-0" />
                )}
                <span className="text-[10px] font-extrabold text-[#04983D] dark:text-[#0ECD5A] tracking-[0.04em] uppercase truncate">
                  {gateLabel}
                </span>
              </div>

              <span className="shrink-0 h-6 px-2.5 rounded-full bg-[#FFFFFF] dark:bg-obsidian-850 border border-[#E2E8F0]/80 dark:border-white/15 shadow-[0_3px_10px_rgba(15,23,42,0.1)] font-mono text-[10.5px] font-extrabold text-[#1A1A1A] dark:text-slate-100 flex items-center justify-center">
                {formattedTimer}
              </span>
            </div>

            {/* Courier Details + Vertical Hairline + Courier Scooter 3D Icon Box */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] sm:text-[14.5px] font-extrabold text-[#1A1A1A] dark:text-white leading-tight truncate tracking-tight">
                  {visitorTitle}
                </h3>
                <p className="text-[11px] font-medium text-[#5B5B5B] dark:text-slate-300 leading-snug mt-0.5 line-clamp-2">
                  {subtitle}
                </p>
              </div>

              <div className="h-9 w-px bg-[#1A1A1A]/15 dark:bg-white/15 shrink-0" />

              {/* Soft Mint Square Badge with 3D Green Delivery Scooter Icon */}
              <div className="w-11 h-11 rounded-2xl bg-[#ECFDF4] dark:bg-emerald-950/55 border border-[#BDEBD9]/55 dark:border-emerald-800/40 flex items-center justify-center shrink-0 shadow-2xs">
                <CourierScooter3DIcon />
              </div>
            </div>
          </div>
        </button>

        {/* Bottom Action Row: Two Tactile 3D Glossy Pill Buttons */}
        {status === 'pending' ? (
          <div className="flex items-center gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={onDeny}
              className="flex-1 h-11 rounded-full bg-gradient-to-b from-[#FAFBFD] via-[#EFF4FA] to-[#E5ECF4] hover:from-red-50 hover:to-red-100 dark:from-[#1D283A] dark:via-[#162030] dark:to-[#0F172A] dark:hover:from-red-950/60 dark:hover:to-red-900/50 border border-white/95 dark:border-white/15 text-[#1A1A1A] hover:text-red-700 dark:text-slate-100 dark:hover:text-red-300 font-extrabold text-[13px] flex items-center justify-center gap-1.5 shadow-[0_5px_12px_rgba(15,23,42,0.08),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(148,163,184,0.3)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
            >
              <XCircle size={17} strokeWidth={2.2} />
              <span>Deny</span>
            </button>

            <button
              type="button"
              onClick={onAllow}
              className="flex-[1.28] h-11 rounded-full bg-gradient-to-b from-[#2CE472] via-[#04BB49] to-[#039A3C] hover:from-[#34EC7A] hover:to-[#04A641] border border-[#5DF395]/65 text-white font-extrabold text-[13px] flex items-center justify-center gap-2 shadow-[0_7px_16px_-2px_rgba(4,187,73,0.45),inset_0_2px_2px_rgba(255,255,255,0.45),inset_0_-3px_4px_rgba(2,115,43,0.45)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
            >
              <EntryDoorArrowIcon />
              <span>Allow Entry</span>
            </button>
          </div>
        ) : (
          <div
            className={`h-10 rounded-full flex items-center justify-center text-xs font-extrabold tracking-wide border ${
              status === 'allowed'
                ? 'bg-white/90 dark:bg-[#0A2E18]/80 border-[#04BB49]/45 text-[#04BB49] dark:text-[#0ECD5A]'
                : 'bg-white/90 dark:bg-red-950/60 border-red-400/50 text-red-700 dark:text-red-300'
            }`}
          >
            {status === 'allowed'
              ? '✓ Allowed — Gate 1 barrier opening'
              : '✕ Denied — Gate 1 Guard notified'}
          </div>
        )}
      </div>
    </section>
  );
};
