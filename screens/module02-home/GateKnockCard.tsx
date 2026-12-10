import React, { useEffect, useState } from 'react';
import { XCircle } from 'lucide-react';

export const GATE_KNOCK_ASSETS = {
  guardKiosk: '/assets/gate/guard-kiosk-3d.png',
  verifiedShield: '/assets/gate/verified-shield-3d.png',
  sentryPill: '/assets/gate/sentry-pill-3d.png',
  clockIcon: '/assets/gate/clock-3d.png',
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
  subtitle = 'At Boom Barrier • Package for Unit 1204',
  initialSeconds = 45,
  onExpand,
  onAllow,
  onDeny,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [kioskFailed, setKioskFailed] = useState<boolean>(false);
  const [shieldFailed, setShieldFailed] = useState<boolean>(false);
  const [sentryFailed, setSentryFailed] = useState<boolean>(false);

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
      className={`relative rounded-[28px] overflow-hidden select-none transition-all duration-200 ${
        status === 'allowed'
          ? 'bg-gradient-to-br from-[#E8FBF0] via-[#F4FDF8] to-[#D8F7E6] dark:from-[#092416] dark:via-[#0B171D] dark:to-[#0A2918] border-[1.75px] border-[#04BB49] shadow-[0_12px_28px_-6px_rgba(4,187,73,0.3)]'
          : status === 'denied'
          ? 'bg-gradient-to-br from-red-50 via-white to-red-50/70 dark:from-[#240B10] dark:via-[#140E14] dark:to-[#1F0B10] border-[1.75px] border-red-500 shadow-[0_12px_28px_-6px_rgba(220,38,38,0.25)]'
          : 'bg-gradient-to-br from-[#EAFAF1] via-[#F7FEFA] to-[#E2F8EC] dark:from-[#091D14] dark:via-[#0B121D] dark:to-[#081A12] border-[1.75px] border-[#2AD96B]/85 dark:border-[#0ECD5A]/75 shadow-[0_10px_26px_-6px_rgba(4,187,73,0.25),0_0_0_3px_rgba(14,205,90,0.12)] hover:shadow-[0_14px_30px_-6px_rgba(4,187,73,0.35),0_0_0_3px_rgba(14,205,90,0.2)]'
      }`}
    >
      {/* Ambient Background Vector Skyline & Flowing Mint Waves (Matching Target Design) */}
      <svg
        viewBox="0 0 360 185"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Subtle left residential towers silhouette */}
        <g fill="#04BB49" fillOpacity="0.09">
          <rect x="14" y="22" width="18" height="82" rx="2" />
          <rect x="36" y="34" width="22" height="72" rx="2" />
          <rect x="62" y="14" width="20" height="92" rx="2" />
          <rect x="86" y="42" width="16" height="64" rx="2" />
        </g>
        {/* Soft flowing mint-emerald bottom waves */}
        <path
          d="M0 118C55 104 102 128 164 134C228 140 296 108 360 122V185H0V118Z"
          fill="#0ECD5A"
          fillOpacity="0.14"
        />
        <path
          d="M0 142C72 152 135 126 212 134C276 141 324 126 360 116V185H0V142Z"
          fill="#04BB49"
          fillOpacity="0.11"
        />
        {/* Soft white center-top luminance wash for crisp typography legibility */}
        <ellipse cx="220" cy="70" rx="145" ry="62" fill="#FFFFFF" fillOpacity="0.55" className="dark:opacity-0" />
      </svg>

      {/* Main Content Foreground */}
      <div className="relative z-10 px-3 pt-3 pb-3 flex flex-col gap-2.5">
        {/* Top Row Button: Left 3D Guard Kiosk + Center Info + Timer & Sentry Pill */}
        <button
          type="button"
          onClick={onExpand}
          aria-label="Open full-screen gate knock approval view"
          className="w-full text-left flex items-start gap-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#04BB49] cursor-pointer group"
        >
          {/* 3D Guard Kiosk PNG Vector Cutout */}
          <div className="w-[96px] sm:w-[104px] shrink-0 flex items-end justify-center pt-1 group-hover:scale-[1.03] transition-transform">
            {!kioskFailed ? (
              <img
                src={GATE_KNOCK_ASSETS.guardKiosk}
                alt="Gate 1 Guard Kiosk and Boom Barrier"
                onError={() => setKioskFailed(true)}
                className="w-full h-auto max-h-[82px] object-contain drop-shadow-[0_6px_10px_rgba(4,120,60,0.22)] select-none"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-[#E8FBF0] border border-[#04BB49]/30 flex items-center justify-center text-[#04BB49] font-extrabold text-xs">
                GATE 1
              </div>
            )}
          </div>

          {/* Right Info Block */}
          <div className="min-w-0 flex-1 flex flex-col gap-1">
            {/* Top Status Badge + Tactile 3D Timer Pill */}
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1 min-w-0">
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
                <span className="text-[10px] font-extrabold text-[#048A37] dark:text-[#0ECD5A] tracking-[0.04em] uppercase truncate">
                  {gateLabel}
                </span>
              </div>

              <span className="shrink-0 h-6 px-2.5 rounded-full bg-gradient-to-b from-white to-[#EEF3F8] dark:from-[#1B2538] dark:to-[#111827] border border-white/95 dark:border-white/15 shadow-[0_2px_6px_rgba(15,23,42,0.08),inset_0_-1px_2px_rgba(148,163,184,0.28)] font-mono text-[10.5px] font-extrabold text-slate-700 dark:text-slate-100 flex items-center justify-center">
                {formattedTimer}
              </span>
            </div>

            {/* Courier Details + Vertical Divider + In Sentry 3D Pill */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="min-w-0 flex-1">
                <h3 className="text-[13.5px] sm:text-[14px] font-extrabold text-slate-900 dark:text-white leading-tight truncate">
                  {visitorTitle}
                </h3>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-300 leading-snug mt-0.5 line-clamp-2">
                  {subtitle}
                </p>
              </div>

              <div className="h-9 w-px bg-slate-300/75 dark:bg-white/15 shrink-0" />

              {/* Tactile In-Sentry 3D Pill Graphic */}
              <div className="shrink-0">
                {!sentryFailed ? (
                  <img
                    src={GATE_KNOCK_ASSETS.sentryPill}
                    alt="In Sentry"
                    onError={() => setSentryFailed(true)}
                    className="h-[38px] w-auto object-contain drop-shadow-[0_3px_6px_rgba(4,187,73,0.18)] select-none"
                  />
                ) : (
                  <span className="h-9 px-2.5 rounded-full bg-[#E8FBF0] border border-[#04BB49]/40 text-[#038334] text-[10px] font-extrabold flex items-center">
                    In Sentry
                  </span>
                )}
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
              className="flex-1 h-11 rounded-full bg-gradient-to-b from-[#FAFBFD] via-[#EEF3F9] to-[#E2EAF3] hover:from-red-50 hover:to-red-100 dark:from-[#1D283A] dark:via-[#162030] dark:to-[#0F172A] dark:hover:from-red-950/60 dark:hover:to-red-900/50 border border-white/95 dark:border-white/15 text-slate-900 hover:text-red-700 dark:text-slate-100 dark:hover:text-red-300 font-extrabold text-[13px] flex items-center justify-center gap-1.5 shadow-[0_5px_12px_rgba(15,23,42,0.08),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(148,163,184,0.3)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
            >
              <XCircle size={17} strokeWidth={2.2} />
              <span>Deny</span>
            </button>

            <button
              type="button"
              onClick={onAllow}
              className="flex-[1.3] h-11 rounded-full bg-gradient-to-b from-[#1BE066] via-[#04BB49] to-[#029439] hover:from-[#22E86E] hover:to-[#03A33F] border border-[#3BF27F]/65 text-white font-extrabold text-[13px] flex items-center justify-center gap-2 shadow-[0_7px_16px_-2px_rgba(4,187,73,0.45),inset_0_2px_2px_rgba(255,255,255,0.45),inset_0_-3px_4px_rgba(2,115,43,0.45)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
            >
              <EntryDoorArrowIcon />
              <span>Allow Entry</span>
            </button>
          </div>
        ) : (
          <div
            className={`h-10 rounded-full flex items-center justify-center text-xs font-extrabold tracking-wide border ${
              status === 'allowed'
                ? 'bg-white/85 dark:bg-[#0A2E18]/80 border-[#04BB49]/40 text-[#038334] dark:text-[#0ECD5A]'
                : 'bg-white/85 dark:bg-red-950/60 border-red-400/50 text-red-700 dark:text-red-300'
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
