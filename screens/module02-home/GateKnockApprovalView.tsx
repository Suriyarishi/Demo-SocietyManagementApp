import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  DoorClosed,
  Package,
  Phone,
  UserCheck,
  Wrench,
  XCircle,
} from 'lucide-react';

export type GateVisitorType = 'delivery' | 'cab' | 'guest' | 'service';

export interface GateKnockApprovalViewProps {
  visitorType?: GateVisitorType;
  visitorName?: string;
  sourceName?: string;
  unitLabel?: string;
  societyName?: string;
  onClose?: () => void;
  onAllow: () => void;
  onDeny: () => void;
  onLeaveWithSecurity?: () => void;
  onCall?: () => void;
}

interface VariantVisualConfig {
  eyebrow: string;
  heroImg: string;
  heroAlt: string;
  heroWidthClass: string;
  statusLine1: string;
  statusLine2: string;
  leaveTooltip: string;
  IconComponent: React.FC<{ size?: number; className?: string; strokeWidth?: number }>;
}

const VISITOR_VARIANTS: Record<GateVisitorType, VariantVisualConfig> = {
  delivery: {
    eyebrow: 'DELIVERY FROM',
    heroImg: '/assets/gate/delivery-rider-3d.png',
    heroAlt: 'Delivery courier rider waiting at gate',
    heroWidthClass: 'w-[116px] sm:w-[122px] right-1 bottom-0',
    statusLine1: 'Your delivery is waiting at the gate',
    statusLine2: 'for approval',
    leaveTooltip: 'Leave with security at Gate 1',
    IconComponent: Package,
  },
  cab: {
    eyebrow: 'CAB FROM',
    heroImg: '/assets/gate/cab-taxi-3d.png',
    heroAlt: 'Taxi cab waiting at gate',
    heroWidthClass: 'w-[172px] sm:w-[180px] right-0 bottom-0',
    statusLine1: 'Your cab is waiting at the gate',
    statusLine2: 'for approval',
    leaveTooltip: 'Record gate instruction for Guard',
    IconComponent: Car,
  },
  guest: {
    eyebrow: 'GUEST FROM',
    heroImg: '/assets/gate/guest-visitor-3d.png',
    heroAlt: 'Guest waiting at gate',
    heroWidthClass: 'w-[116px] sm:w-[122px] right-1 bottom-0',
    statusLine1: 'Your guest is waiting at the gate',
    statusLine2: 'for approval',
    leaveTooltip: 'Ask guard to verify ID & log entry',
    IconComponent: UserCheck,
  },
  service: {
    eyebrow: 'SERVICE PERSON',
    heroImg: '/assets/gate/service-tech-3d.png',
    heroAlt: 'Technician waiting at gate',
    heroWidthClass: 'w-[106px] sm:w-[112px] right-2 bottom-0',
    statusLine1: 'A service person is waiting for',
    statusLine2: 'your approval',
    leaveTooltip: 'Verify service tool pass at Gate 1',
    IconComponent: Wrench,
  },
};

export const GateKnockApprovalView: React.FC<GateKnockApprovalViewProps> = ({
  visitorType = 'delivery',
  visitorName = 'Kunal',
  sourceName = 'Amazon',
  unitLabel = 'Tower 2 — Flat 1204',
  societyName = 'Prestige Lakeside Habitat',
  onClose,
  onAllow,
  onDeny,
  onLeaveWithSecurity,
  onCall,
}) => {
  const cfg = VISITOR_VARIANTS[visitorType];
  const StatusIcon = cfg.IconComponent;

  const formattedSociety = societyName.trim() || 'Prestige Lakeside Habitat';
  const formattedUnit = unitLabel.includes('—')
    ? unitLabel
    : unitLabel.replace(/\s*[•-]\s*/g, ' — ') || 'Tower 2 — Flat 1204';

  return (
    <div className="w-full min-h-full bg-gradient-to-b from-[#D7FCE7] via-[#E0FFE9] to-[#D4FBE4] dark:from-[#070E0B] dark:via-[#070A11] dark:to-[#06120B] flex flex-col justify-between px-3.5 pt-3 pb-2.5 select-none text-left">
      {/* Top Hunt Lockdoor Brand + Society Header */}
      <div className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <div className="flex items-center gap-2 shrink-0">
          <img
            src="/assets/gate/hunt-lockdoor-logo.png"
            alt="Hunt Lockdoor"
            className="w-9 h-9 rounded-xl object-contain shrink-0 drop-shadow-xs"
          />
          <div className="flex flex-col leading-[1.02]">
            <span className="text-[14.5px] font-extrabold text-[#046C2E] dark:text-[#0ECD5A] tracking-tight">
              Hunt
            </span>
            <span className="text-[14.5px] font-extrabold text-[#046C2E] dark:text-[#0ECD5A] tracking-tight">
              Lockdoor
            </span>
          </div>
        </div>

        <div className="min-w-0 text-right">
          <p className="text-[11.5px] font-extrabold text-[#0F1E2E] dark:text-white tracking-tight truncate leading-tight">
            {formattedSociety}
          </p>
          <p className="text-[9.5px] font-medium text-[#4B6358] dark:text-slate-400 truncate leading-tight mt-0.5">
            Towards a Safer Community
          </p>
        </div>
      </div>

      {/* Center Floating Light-Mint / White Card */}
      <div className="w-full rounded-[28px] bg-gradient-to-b from-[#F4FCF8] via-[#FFFFFF] to-[#F3FBF7] dark:from-[#0B1914] dark:via-[#0B121D] dark:to-[#081510] border-[1.25px] border-[#BDEBD9] dark:border-emerald-900/55 shadow-[0_14px_34px_-8px_rgba(4,120,56,0.16)] px-4 pt-3 pb-3.5 relative overflow-hidden flex flex-col gap-2.5 my-auto">
        {/* Top 3D Visual Scene Stage */}
        <div className="relative h-[176px] w-full overflow-hidden">
          {/* Pastel Skyline & Mint Leaf Background Vectors */}
          <svg
            viewBox="0 0 340 176"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {/* Subtle tower skyline behind left gatehouse */}
            <g fill="#04BB49" fillOpacity="0.10">
              <rect x="6" y="34" width="26" height="82" rx="3" />
              <rect x="38" y="18" width="28" height="98" rx="3" />
              <rect x="72" y="28" width="24" height="88" rx="3" />
              <rect x="102" y="42" width="22" height="74" rx="3" />
            </g>
            {/* Subtle botanical mint leaves on right & center */}
            <g fill="#04BB49" fillOpacity="0.11">
              <path d="M268 18C280 12 292 18 294 28C282 32 272 28 268 18Z" />
              <path d="M286 30C298 22 310 26 312 37C300 42 290 38 286 30Z" />
              <path d="M168 90C180 86 190 92 190 102C179 104 170 99 168 90Z" />
            </g>
          </svg>

          {/* Left: 3D Guard Kiosk with Boom Barrier */}
          <img
            src="/assets/gate/guard-kiosk-3d.png"
            alt="Gate 1 Guard Kiosk"
            className="absolute left-0 top-3.5 w-[148px] sm:w-[154px] h-auto object-contain drop-shadow-[0_6px_12px_rgba(4,120,60,0.18)] select-none"
          />

          {/* Top-Center: Floating Verified Shield Speech Bubble */}
          <img
            src="/assets/gate/shield-bubble-3d.png"
            alt="Verified Gate Arrival"
            className="absolute left-[46%] top-2 w-[46px] h-auto object-contain drop-shadow-[0_5px_12px_rgba(4,187,73,0.28)] select-none"
          />

          {/* Lower-Right: Visitor-Type 3D Illustration */}
          <img
            src={cfg.heroImg}
            alt={cfg.heroAlt}
            className={`absolute ${cfg.heroWidthClass} h-auto object-contain drop-shadow-[0_6px_14px_rgba(15,23,42,0.14)] select-none`}
          />
        </div>

        {/* Visitor Title + Building Unit + Portrait Avatar & Call Badge */}
        <div className="flex items-start justify-between gap-2 pt-0.5">
          <div className="min-w-0 flex-1">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#4B6358] dark:text-emerald-300/75 block">
              {cfg.eyebrow}
            </span>
            <h2 className="text-[21px] font-extrabold text-[#111827] dark:text-white leading-[1.12] tracking-tight mt-0.5">
              {visitorType === 'guest' ? (
                <>
                  {visitorName} -<br />
                  {sourceName}
                </>
              ) : visitorType === 'service' ? (
                <>
                  {visitorName}
                  <br />
                  {sourceName}
                </>
              ) : (
                <>
                  {visitorName} from
                  <br />
                  {sourceName}
                </>
              )}
            </h2>

            <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[#4B6358] dark:text-emerald-300/75 block mt-2.5">
              BUILDING
            </span>
            <p className="text-[13px] font-bold text-[#1A1A1A] dark:text-slate-100 leading-tight mt-0.5">
              {formattedUnit}
            </p>
          </div>

          {/* Kunal Avatar with Floating Green Phone Call Button */}
          <div className="relative shrink-0 mt-3.5">
            <div className="w-[70px] h-[70px] rounded-full overflow-hidden border-[2.5px] border-white dark:border-slate-800 shadow-[0_6px_16px_rgba(0,0,0,0.14)] bg-[#EAF9F3]">
              <img
                src="/assets/gate/kunal-avatar-3d.png"
                alt={visitorName}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={onCall}
              title={`Call ${visitorName}`}
              aria-label={`Call ${visitorName}`}
              className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#04BB49] hover:bg-[#039A3C] text-white border-2 border-white dark:border-[#0B121D] shadow-md flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
            >
              <Phone size={12} className="fill-current" />
            </button>
          </div>
        </div>

        {/* Soft Mint Inset Waiting Approval Banner */}
        <div className="rounded-2xl bg-[#E5F7ED] dark:bg-emerald-950/55 border border-[#BDEBD9]/80 dark:border-emerald-800/40 px-3.5 py-2.5 flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#D3F3E2] dark:bg-emerald-900/60 flex items-center justify-center shrink-0">
            <StatusIcon size={16} strokeWidth={2.2} className="text-[#046C2E] dark:text-[#0ECD5A]" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-[#1A1A1A] dark:text-white leading-tight">
              {cfg.statusLine1}
            </p>
            <p className="text-[11px] font-semibold text-[#048A37] dark:text-[#0ECD5A] leading-tight mt-0.5">
              {cfg.statusLine2}
            </p>
          </div>
        </div>

        {/* Bottom 4-Control Action Row */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          {/* Left Back / Close Square Button */}
          <button
            type="button"
            onClick={onClose || onDeny}
            title="Back to Home"
            aria-label="Close gate knock view"
            className="w-10 h-10 rounded-xl bg-[#EAF9F3] hover:bg-[#D5F3E2] dark:bg-emerald-950/60 border border-[#BDEBD9] dark:border-emerald-800/50 text-[#046C2E] dark:text-emerald-300 flex items-center justify-center shrink-0 transition-colors press-scale cursor-pointer"
          >
            <ArrowLeft size={16} strokeWidth={2.3} />
          </button>

          {/* Deny Pill Button */}
          <button
            type="button"
            onClick={onDeny}
            className="flex-1 h-10 rounded-full bg-[#FFFFFF] hover:bg-red-50 dark:bg-obsidian-850 dark:hover:bg-red-950/40 border border-[#DCE5E0] dark:border-white/15 text-[#1A1A1A] hover:text-red-700 dark:text-slate-100 dark:hover:text-red-300 font-extrabold text-[12.5px] flex items-center justify-center gap-1.5 shadow-[0_3px_10px_rgba(15,23,42,0.08)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
          >
            <XCircle size={15} strokeWidth={2.2} />
            <span>Deny</span>
          </button>

          {/* Allow Entry Green Gradient Pill Button */}
          <button
            type="button"
            onClick={onAllow}
            className="flex-[1.35] h-10 rounded-full bg-gradient-to-b from-[#17D65E] via-[#04BB49] to-[#028E36] hover:from-[#22E46B] hover:to-[#039C3D] border border-[#4FE08A]/65 text-white font-extrabold text-[12.5px] flex items-center justify-center gap-1.5 shadow-[0_6px_16px_-2px_rgba(4,187,73,0.45),inset_0_1.5px_1.5px_rgba(255,255,255,0.4)] active:translate-y-[1px] press-scale cursor-pointer transition-all"
          >
            <span>Allow Entry</span>
            <ArrowRight size={14} strokeWidth={2.6} />
          </button>

          {/* Right Leave-with-Security / Gate Action Square Button */}
          <button
            type="button"
            onClick={onLeaveWithSecurity || onClose}
            title={cfg.leaveTooltip}
            aria-label={cfg.leaveTooltip}
            className="w-10 h-10 rounded-xl bg-[#EAF9F3] hover:bg-[#D5F3E2] dark:bg-emerald-950/60 border border-[#BDEBD9] dark:border-emerald-800/50 text-[#046C2E] dark:text-emerald-300 flex items-center justify-center shrink-0 transition-colors press-scale cursor-pointer"
          >
            <DoorClosed size={17} strokeWidth={2.1} />
          </button>
        </div>
      </div>

      {/* Attribution Footer */}
      <div className="pt-2 pb-0.5 text-center text-[10px] font-medium text-[#4B6358] dark:text-slate-400 flex items-center justify-center gap-2 shrink-0">
        <span>Gate access made simple.</span>
        <span className="opacity-35">|</span>
        <span>
          Powered by{' '}
          <strong className="font-black text-[#046C2E] dark:text-[#0ECD5A] tracking-wide">
            HUNT
          </strong>
        </span>
      </div>
    </div>
  );
};
