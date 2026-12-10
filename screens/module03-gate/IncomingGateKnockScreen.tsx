import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { GateKnockApprovalView } from '../module02-home/GateKnockApprovalView';

interface IncomingGateKnockScreenProps {
  onClose?: () => void;
  onAllow?: () => void;
  onAllowEntry?: () => void;
  onDeny?: () => void;
  onDenyEntry?: () => void;
  onLeaveAtGate?: () => void;
  onCallGuard?: () => void;
}

export const IncomingGateKnockScreen: React.FC<IncomingGateKnockScreenProps> = ({
  onClose,
  onAllow,
  onAllowEntry,
  onDeny,
  onDenyEntry,
  onLeaveAtGate,
  onCallGuard,
}) => {
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const handleApprove = () => {
    if (onAllow) onAllow();
    else if (onAllowEntry) onAllowEntry();
    else if (onClose) onClose();
  };

  const handleDeny = () => {
    if (onDeny) onDeny();
    else if (onDenyEntry) onDenyEntry();
    else if (onClose) onClose();
  };

  const handleLeaveSecurity = () => {
    showToast('Instruction recorded: Hold / guide cab at Gate 1');
    setTimeout(() => {
      if (onLeaveAtGate) onLeaveAtGate();
      else if (onClose) onClose();
    }, 1000);
  };

  return (
    <div className="w-full min-h-full relative flex flex-col animate-in fade-in duration-300">
      {toastMsg && (
        <div className="absolute top-12 left-4 right-4 z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-[#04BB49]/40 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top duration-200">
          <Check size={15} className="text-[#04BB49] shrink-0" />
          <span className="flex-1 text-[11px] leading-tight">{toastMsg}</span>
        </div>
      )}

      <GateKnockApprovalView
        visitorType="cab"
        visitorName="Kunal"
        sourceName="Uber"
        unitLabel="Tower 2 — Flat 1204"
        societyName="Prestige Lakeside Habitat"
        onClose={onClose}
        onAllow={handleApprove}
        onDeny={handleDeny}
        onLeaveWithSecurity={handleLeaveSecurity}
        onCall={() => {
          if (onCallGuard) onCallGuard();
          else showToast('Calling Kunal (Uber Cab)...');
        }}
      />
    </div>
  );
};
