import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { Badge } from '../../components/UIComponents';
import {
  BayMarker3D,
  CameraProof3D,
  GuardClamp3D,
  ParkingAlertStudio3D,
} from './wrong-parking/WrongParking3DGraphics';
import {
  DUMMY_EVIDENCE_PRESETS,
  PARKING_BAY_PRESETS,
  VIOLATION_REASON_CHIPS,
  type SubmittedParkingNotice,
} from './wrong-parking/wrongParkingData';

interface WrongParkingReportScreenProps {
  onBack: () => void;
}

const SIMPLE_LOCATIONS = PARKING_BAY_PRESETS.filter(
  (bay) => bay.id === 'bay_b1_142' || bay.id === 'bay_driveway' || bay.id === 'bay_ev'
);

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const WrongParkingReportScreen: React.FC<WrongParkingReportScreenProps> = ({ onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedBayId, setSelectedBayId] = useState<string>(SIMPLE_LOCATIONS[0].id);
  const [offendingPlate, setOffendingPlate] = useState<string>(
    DUMMY_EVIDENCE_PRESETS[0].plateDetected
  );
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [photoCleared, setPhotoCleared] = useState<boolean>(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [customPhotoLabel, setCustomPhotoLabel] = useState<string>('Captured Camera Proof');

  const [showNote, setShowNote] = useState<boolean>(false);
  const [noteText, setNoteText] = useState<string>('');

  const [activeNotice, setActiveNotice] = useState<SubmittedParkingNotice | null>(null);
  const [pastNotices, setPastNotices] = useState<SubmittedParkingNotice[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(15 * 60);
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2400);
  };

  useEffect(() => {
    if (!activeNotice || activeNotice.resolved) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeNotice]);

  const activeBay =
    SIMPLE_LOCATIONS.find((b) => b.id === selectedBayId) ?? SIMPLE_LOCATIONS[0];
  const activeIssue =
    VIOLATION_REASON_CHIPS.find((i) => i.id === activeBay.defaultIssueId) ??
    VIOLATION_REASON_CHIPS[0];
  const activePreset = DUMMY_EVIDENCE_PRESETS[presetIndex] ?? DUMMY_EVIDENCE_PRESETS[0];

  const attachedPhotoUrl = photoCleared ? null : customPhotoUrl ?? activePreset.imageUrl;
  const attachedPhotoTitle = customPhotoUrl
    ? customPhotoLabel
    : `Sample ${presetIndex + 1}/${DUMMY_EVIDENCE_PRESETS.length} • ${activePreset.title}`;

  const handleSelectLocation = (bayId: string) => {
    setSelectedBayId(bayId);
    const matchingIdx = DUMMY_EVIDENCE_PRESETS.findIndex((p) => p.baySuggestedId === bayId);
    if (matchingIdx !== -1 && !customPhotoUrl) {
      setPresetIndex(matchingIdx);
      setPhotoCleared(false);
      setOffendingPlate(DUMMY_EVIDENCE_PRESETS[matchingIdx].plateDetected);
    }
  };

  const handleNextDummyPhoto = () => {
    const nextIdx = (presetIndex + 1) % DUMMY_EVIDENCE_PRESETS.length;
    const nextPreset = DUMMY_EVIDENCE_PRESETS[nextIdx];
    setCustomPhotoUrl(null);
    setPhotoCleared(false);
    setPresetIndex(nextIdx);
    setSelectedBayId(nextPreset.baySuggestedId);
    setOffendingPlate(nextPreset.plateDetected);
  };

  const handleUploadLocalPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomPhotoUrl(objectUrl);
    setCustomPhotoLabel(file.name.replace(/\.[^.]+$/, '') || 'Uploaded Photo Proof');
    setPhotoCleared(false);
    showToast('Camera photo attached');
    e.target.value = '';
  };

  const handleClearPhoto = () => {
    setCustomPhotoUrl(null);
    setPhotoCleared(true);
  };

  const handleDispatchNotice = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPlate = offendingPlate.trim().toUpperCase();
    if (!cleanedPlate || cleanedPlate.length < 5) {
      showToast('Enter a valid vehicle number (e.g. KA-01-MJ-4921)');
      return;
    }
    if (!attachedPhotoUrl) {
      showToast('Please attach a photo proof before sending');
      return;
    }

    const notice: SubmittedParkingNotice = {
      id: `PRK-${Math.floor(1000 + Math.random() * 9000)}`,
      plateNumber: cleanedPlate,
      bayLabel: activeBay.label,
      issueLabel: noteText.trim() ? `${activeIssue.label} • ${noteText.trim()}` : activeIssue.label,
      photoUrl: attachedPhotoUrl,
      photoTitle: attachedPhotoTitle,
      matchedOwnerUnit: activePreset.suspectedOwnerUnit,
      createdAtLabel: 'Just now',
      guardEscalated: false,
      resolved: false,
    };

    setRemainingSeconds(15 * 60);
    setActiveNotice(notice);
    showToast(`15m alert sent to ${cleanedPlate} owner`);
  };

  const handleResolveActive = () => {
    if (!activeNotice) return;
    const closed = { ...activeNotice, resolved: true };
    setPastNotices((prev) => [closed, ...prev]);
    setActiveNotice(null);
    showToast(`Dispute #${closed.id} closed • Bay clear`);
  };

  const handleEscalateGuard = () => {
    if (!activeNotice) return;
    setActiveNotice({ ...activeNotice, guardEscalated: true });
    showToast('Gate 2 security guard notified with clamp kit');
  };

  const progressPct = Math.round(((15 * 60 - remainingSeconds) / (15 * 60)) * 100);

  return (
    <div className="w-full min-h-full flex flex-col bg-[#E0FFE9] dark:bg-[#070A11] text-left pb-20 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="absolute top-14 left-3 right-3 z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-white/10 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top duration-200">
          <CheckCircle2 size={15} className="text-[#0ECD5A] shrink-0" />
          <span className="flex-1 text-[11px] leading-tight">{toastMsg}</span>
        </div>
      )}

      {/* Hidden Native Camera / File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleUploadLocalPhoto}
        className="hidden"
      />

      {/* Sticky Minimal Header (Lockdoor-Navbar Top #E0FFE9) */}
      <header className="sticky top-0 z-30 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0 cursor-pointer"
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.3} />
          </button>
          <div className="min-w-0">
            <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              Report Wrong Parking
            </h2>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
              3 simple steps • 15-min anonymous alert
            </p>
          </div>
        </div>

        <ParkingAlertStudio3D className="w-10 h-10 rounded-xl border border-slate-200/80 dark:border-white/15 shadow-2xs shrink-0" />
      </header>

      <main className="px-4 pt-4 flex flex-col gap-5">
        {!activeNotice ? (
          <form onSubmit={handleDispatchNotice} className="flex flex-col gap-5">
            {/* Parameter 1: Location */}
            <section className="flex flex-col gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-0.5">
                1. Location
              </span>

              <div className="p-3.5 rounded-2xl bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 shadow-2xs flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center shrink-0">
                      <BayMarker3D size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-mono font-extrabold text-[13px] text-slate-900 dark:text-white truncate">
                        {activeBay.label}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {activeIssue.label}
                      </p>
                    </div>
                  </div>
                  <Badge variant={activeBay.ownershipTone} size="sm">
                    {activeBay.ownershipLabel}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-white/[0.05] p-1 rounded-xl">
                  {SIMPLE_LOCATIONS.map((bay) => {
                    const selected = bay.id === selectedBayId;
                    const pillLabel =
                      bay.id === 'bay_b1_142'
                        ? 'My Bay'
                        : bay.id === 'bay_driveway'
                        ? 'Driveway'
                        : 'EV Bay';
                    return (
                      <button
                        key={bay.id}
                        type="button"
                        onClick={() => handleSelectLocation(bay.id)}
                        className={`h-9 rounded-lg text-xs font-bold transition-all press-scale cursor-pointer ${
                          selected
                            ? 'bg-white dark:bg-[#04BB49] text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                        }`}
                      >
                        {pillLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Parameter 2: Vehicle Number */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-0.5">
                <label
                  htmlFor="offending-plate-input"
                  className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  2. Vehicle Number
                </label>
                <button
                  type="button"
                  onClick={() => setShowNote((prev) => !prev)}
                  className="text-[11px] font-bold text-[#038334] dark:text-[#0ECD5A] cursor-pointer"
                >
                  {showNote ? 'Hide note' : '+ Add note'}
                </button>
              </div>

              <div className="h-12 rounded-2xl bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/15 focus-within:border-[#04BB49] focus-within:ring-4 focus-within:ring-[#04BB49]/15 flex items-center overflow-hidden shadow-2xs">
                <div className="w-11 h-full bg-slate-900 dark:bg-white/10 text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-[8.5px] font-extrabold tracking-widest text-[#0ECD5A]">
                    IND
                  </span>
                  <div className="w-3 h-0.5 bg-amber-400 rounded-full mt-0.5" />
                </div>

                <input
                  id="offending-plate-input"
                  type="text"
                  value={offendingPlate}
                  onChange={(e) => setOffendingPlate(e.target.value.toUpperCase())}
                  placeholder="KA-01-MJ-4921"
                  maxLength={14}
                  className="flex-1 min-w-0 w-full h-full px-3 bg-transparent font-mono font-extrabold text-[15px] tracking-wider text-slate-900 dark:text-white placeholder:text-slate-400 outline-none uppercase"
                  required
                />

                {offendingPlate && (
                  <button
                    type="button"
                    onClick={() => setOffendingPlate('')}
                    className="w-8 h-8 mr-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-300 flex items-center justify-center press-scale shrink-0 cursor-pointer"
                    aria-label="Clear vehicle number"
                  >
                    <X size={13} strokeWidth={2.4} />
                  </button>
                )}
              </div>

              {showNote && (
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Optional note (e.g. Blocking rear exit since 7 PM)"
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-[#04BB49]"
                />
              )}
            </section>

            {/* Parameter 3: Photo Proof (Clean Unobscured Card + Single Bar) */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  3. Photo Proof
                </span>
                {attachedPhotoUrl && (
                  <button
                    type="button"
                    onClick={handleClearPhoto}
                    className="text-[11px] font-bold text-slate-400 hover:text-red-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {attachedPhotoUrl ? (
                <div className="rounded-2xl overflow-hidden bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 shadow-2xs">
                  <img
                    src={attachedPhotoUrl}
                    alt={attachedPhotoTitle}
                    className="w-full aspect-[16/9] object-cover select-none block"
                  />

                  <div className="p-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold text-slate-800 dark:text-white truncate block">
                        {attachedPhotoTitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handleNextDummyPhoto}
                        className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 text-[11px] font-bold flex items-center gap-1 press-scale cursor-pointer"
                      >
                        <RefreshCw size={12} />
                        <span>Next Photo</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-9 px-2.5 rounded-xl bg-[#E8FBF0] hover:bg-[#D0F7E0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 text-[11px] font-extrabold flex items-center gap-1 press-scale cursor-pointer"
                      >
                        <Camera size={12} />
                        <span>Camera</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B0F19] flex flex-col items-center justify-center gap-3 text-center">
                  <CameraProof3D size={32} />
                  <div>
                    <span className="text-xs font-extrabold text-slate-800 dark:text-white block">
                      Attach Photo of Parked Vehicle
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                      Snap with camera or load a sample basement photo
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="h-9 px-3.5 rounded-xl bg-[#04BB49] text-white text-xs font-extrabold flex items-center gap-1.5 press-scale cursor-pointer"
                    >
                      <Camera size={13} />
                      <span>Open Camera</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextDummyPhoto}
                      className="h-9 px-3.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 press-scale cursor-pointer"
                    >
                      <RefreshCw size={13} />
                      <span>Use Sample</span>
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Primary CTA + Calm Privacy Line */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                className="w-full h-12 rounded-2xl bg-[#04BB49] hover:bg-[#03963B] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#04BB49]/25 press-scale cursor-pointer transition-colors"
              >
                <span>Send 15m Move Alert</span>
              </button>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck size={13} className="text-[#04BB49] shrink-0" />
                <span>Owner notified anonymously • Guard alerted in 15 mins</span>
              </span>
            </div>

            {/* Resolved History (if any) */}
            {pastNotices.length > 0 && (
              <section className="flex flex-col gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                  Resolved Today ({pastNotices.length})
                </span>
                {pastNotices.map((hist) => (
                  <div
                    key={hist.id}
                    className="p-3 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={hist.photoUrl}
                        alt={hist.plateNumber}
                        className="w-11 h-11 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-mono text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {hist.plateNumber}
                        </h4>
                        <p className="text-[10.5px] text-slate-500 truncate">
                          {hist.bayLabel} • Closed
                        </p>
                      </div>
                    </div>
                    <Badge variant="emerald" size="sm">
                      Resolved
                    </Badge>
                  </div>
                ))}
              </section>
            )}
          </form>
        ) : (
          /* Active Live Notice Card */
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0B0F19] border border-amber-300/80 dark:border-amber-700/60 shadow-sm flex flex-col gap-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between gap-2">
              <Badge variant={activeNotice.guardEscalated ? 'crimson' : 'amber'} size="sm">
                {activeNotice.guardEscalated ? 'Guard Dispatched' : '15m Alert Live'}
              </Badge>
              <span className="font-mono text-sm font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Clock size={14} />
                <span>{formatCountdown(remainingSeconds)}</span>
              </span>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10">
              <img
                src={activeNotice.photoUrl}
                alt={activeNotice.photoTitle}
                className="w-16 h-14 rounded-xl object-cover shrink-0 border border-slate-200/80 dark:border-white/10"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A] block">
                  #{activeNotice.id} • {activeNotice.bayLabel}
                </span>
                <h3 className="font-mono text-sm font-extrabold text-slate-900 dark:text-white truncate">
                  {activeNotice.plateNumber}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {activeNotice.matchedOwnerUnit}
                </p>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#04BB49] to-amber-500 transition-all duration-500"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleResolveActive}
                className="w-full h-11 rounded-2xl bg-[#04BB49] hover:bg-[#03963B] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 press-scale cursor-pointer transition-colors"
              >
                <CheckCircle2 size={15} />
                <span>Mark Car Moved</span>
              </button>

              {!activeNotice.guardEscalated ? (
                <button
                  type="button"
                  onClick={handleEscalateGuard}
                  className="w-full h-11 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 press-scale cursor-pointer transition-colors"
                >
                  <GuardClamp3D size={16} />
                  <span>Alert Gate 2 Guard</span>
                </button>
              ) : (
                <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-xs font-bold text-red-700 dark:text-red-300 text-center">
                  Gate 2 Patrol Guard is heading to {activeNotice.bayLabel}.
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveNotice(null);
                  showToast('Alert cancelled');
                }}
                className="h-9 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center justify-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Report another vehicle</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
