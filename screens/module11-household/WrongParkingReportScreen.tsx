import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  FilePlus2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { Badge } from '../../components/UIComponents';
import { PhoneBottomSheet } from '../module06-tickets/home-services/PhoneBottomSheet';
import {
  BayMarker3D,
  CameraProof3D,
  GuardClamp3D,
  NotificationBell3D,
  ParkingAlert3D,
  ParkingAlertStudio3D,
  PlateScanner3D,
  VehicleFastag3D,
} from './wrong-parking/WrongParking3DGraphics';
import {
  DUMMY_EVIDENCE_PRESETS,
  PARKING_BAY_PRESETS,
  VIOLATION_REASON_CHIPS,
  type DummyParkingPhotoPreset,
  type SubmittedParkingNotice,
} from './wrong-parking/wrongParkingData';

interface WrongParkingReportScreenProps {
  onBack: () => void;
}

const QUICK_SCAN_PLATES: {
  plate: string;
  label: string;
  presetId: string;
}[] = [
  { plate: 'KA-01-MJ-4921', label: 'Silver Hatchback • Slot #B1-142', presetId: 'evd_bay_142' },
  { plate: 'KA-03-HT-7712', label: 'White SUV • Exit Ramp T2-B1', presetId: 'evd_driveway' },
  { plate: 'KA-05-NC-2094', label: 'Dark Sedan • Shared EV Bay 03', presetId: 'evd_ev_bay' },
];

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const WrongParkingReportScreen: React.FC<WrongParkingReportScreenProps> = ({ onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedBayId, setSelectedBayId] = useState<string>(PARKING_BAY_PRESETS[0].id);
  const [selectedIssueId, setSelectedIssueId] = useState<string>(VIOLATION_REASON_CHIPS[0].id);
  const [offendingPlate, setOffendingPlate] = useState<string>('KA-01-MJ-4921');
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(
    DUMMY_EVIDENCE_PRESETS[0].id
  );
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [customPhotoTitle, setCustomPhotoTitle] = useState<string>('Captured Basement Photo');
  const [showNoteInput, setShowNoteInput] = useState<boolean>(false);
  const [noteText, setNoteText] = useState<string>('');
  const [showScanSheet, setShowScanSheet] = useState<boolean>(false);

  const [activeNotice, setActiveNotice] = useState<SubmittedParkingNotice | null>(null);
  const [pastNotices, setPastNotices] = useState<SubmittedParkingNotice[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(15 * 60);
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  useEffect(() => {
    if (!activeNotice || activeNotice.resolved) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeNotice]);

  const activeBay =
    PARKING_BAY_PRESETS.find((b) => b.id === selectedBayId) ?? PARKING_BAY_PRESETS[0];
  const activeIssue =
    VIOLATION_REASON_CHIPS.find((i) => i.id === selectedIssueId) ?? VIOLATION_REASON_CHIPS[0];
  const activePreset =
    DUMMY_EVIDENCE_PRESETS.find((p) => p.id === selectedPresetId) ?? null;

  const attachedPhotoUrl = customPhotoUrl ?? activePreset?.imageUrl ?? null;
  const attachedPhotoTitle = customPhotoUrl
    ? customPhotoTitle
    : activePreset?.title ?? 'No Photo Attached';

  const handleSelectBay = (bayId: string) => {
    setSelectedBayId(bayId);
    const bay = PARKING_BAY_PRESETS.find((b) => b.id === bayId);
    if (bay) {
      setSelectedIssueId(bay.defaultIssueId);
    }
  };

  const handleSelectPresetPhoto = (preset: DummyParkingPhotoPreset) => {
    setCustomPhotoUrl(null);
    setSelectedPresetId(preset.id);
    setOffendingPlate(preset.plateDetected);
    setSelectedBayId(preset.baySuggestedId);
    setSelectedIssueId(preset.issueSuggestedId);
    showToast(`Attached proof • Plate ${preset.plateDetected} filled`);
  };

  const handleUploadLocalPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setSelectedPresetId(null);
    setCustomPhotoUrl(objectUrl);
    setCustomPhotoTitle(file.name.replace(/\.[^.]+$/, '') || 'Uploaded Photo Proof');
    showToast('Camera photo proof attached');
    e.target.value = '';
  };

  const handleClearPhoto = () => {
    setCustomPhotoUrl(null);
    setSelectedPresetId(null);
    showToast('Photo removed — tap a sample or Camera to re-attach');
  };

  const handleDispatchNotice = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPlate = offendingPlate.trim().toUpperCase();
    if (!cleanedPlate || cleanedPlate.length < 5) {
      showToast('Enter a valid vehicle plate (e.g. KA-01-MJ-4921)');
      return;
    }
    if (!attachedPhotoUrl) {
      showToast('Please snap or pick a photo proof first');
      return;
    }

    const notice: SubmittedParkingNotice = {
      id: `PRK-${Math.floor(1000 + Math.random() * 9000)}`,
      plateNumber: cleanedPlate,
      bayLabel: activeBay.label,
      issueLabel: activeIssue.label,
      photoUrl: attachedPhotoUrl,
      photoTitle: attachedPhotoTitle,
      matchedOwnerUnit: activePreset?.suspectedOwnerUnit || 'Tower 4 • Flat 602 (Society Registry)',
      createdAtLabel: 'Just now',
      guardEscalated: false,
      resolved: false,
    };

    setRemainingSeconds(15 * 60);
    setActiveNotice(notice);
    showToast(`15m Move Alert sent to ${cleanedPlate} owner & Gate 2 Security`);
  };

  const handleResolveActive = () => {
    if (!activeNotice) return;
    const closed = { ...activeNotice, resolved: true };
    setPastNotices((prev) => [closed, ...prev]);
    setActiveNotice(null);
    showToast(`Dispute #${closed.id} closed • Bay is now clear`);
  };

  const handleEscalateGuard = () => {
    if (!activeNotice) return;
    setActiveNotice({ ...activeNotice, guardEscalated: true });
    showToast('Gate 2 patrol guard dispatched with wheel lock clamp');
  };

  const progressPct = Math.round(((15 * 60 - remainingSeconds) / (15 * 60)) * 100);

  return (
    <div className="w-full min-h-full flex flex-col bg-[#F8FAFC] dark:bg-[#070A11] text-left pb-24 animate-in fade-in duration-200">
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

      {/* Sticky Liquid-Glass Header */}
      <header className="sticky top-0 z-30 glass-dock border-b border-slate-200/80 dark:border-white/10 px-4 py-2.5 flex items-center justify-between gap-2">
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
            <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest block truncate">
              3-TAP PARKING DISPUTE
            </span>
            <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              Wrong Parking Alert
            </h2>
          </div>
        </div>

        <ParkingAlertStudio3D className="w-10 h-10 rounded-xl border border-slate-200/80 dark:border-white/15 shadow-2xs shrink-0" />
      </header>

      <main className="px-4 pt-3.5 flex flex-col gap-4">
        {!activeNotice ? (
          <form onSubmit={handleDispatchNotice} className="flex flex-col gap-4">
            {/* Step 1: Location & Bay Selector */}
            <section className="flex flex-col gap-2">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center shrink-0">
                    <BayMarker3D size={22} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                      REPORTED BAY / ZONE
                    </span>
                    <h3 className="font-mono font-extrabold text-[13px] text-slate-900 dark:text-white truncate">
                      {activeBay.label}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                      {activeBay.zone}
                    </p>
                  </div>
                </div>
                <span className="shrink-0">
                  <Badge variant={activeBay.ownershipTone} size="sm">
                    {activeBay.ownershipLabel}
                  </Badge>
                </span>
              </div>

              {/* 1-Tap Bay Switcher Chips (Hick's Law) */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {PARKING_BAY_PRESETS.map((bay) => {
                  const selected = bay.id === selectedBayId;
                  return (
                    <button
                      key={bay.id}
                      type="button"
                      onClick={() => handleSelectBay(bay.id)}
                      className={`h-9 px-3 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-slate-900 dark:bg-[#04BB49] text-white shadow-xs'
                          : 'bg-white dark:bg-[#0B0F19] text-slate-600 dark:text-slate-300 border border-slate-200/90 dark:border-white/10'
                      }`}
                    >
                      {bay.shortLabel}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Visual Photo Proof + Sample Camera Selector */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-0.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <CameraProof3D size={15} />
                  <span>1. Photo Proof (Tap to Pick or Snap)</span>
                </label>
                {attachedPhotoUrl && (
                  <button
                    type="button"
                    onClick={handleClearPhoto}
                    className="text-[11px] font-bold text-slate-400 hover:text-red-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={12} />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {attachedPhotoUrl ? (
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-white/10 shadow-2xs group">
                  <img
                    src={attachedPhotoUrl}
                    alt={attachedPhotoTitle}
                    className="w-full aspect-[16/9] object-cover select-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#04BB49] text-white text-[9.5px] font-extrabold uppercase tracking-wide">
                        <CheckCircle2 size={10} />
                        Plate + Bay Verified
                      </span>
                      <p className="text-xs font-bold text-white truncate mt-1">
                        {attachedPhotoTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="h-9 px-3 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-[11px] font-extrabold flex items-center gap-1.5 press-scale shrink-0 shadow-sm cursor-pointer"
                    >
                      <Camera size={13} />
                      <span>Retake</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-36 rounded-2xl border-2 border-dashed border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B0F19] hover:border-[#04BB49]/60 flex flex-col items-center justify-center gap-2 press-scale cursor-pointer"
                >
                  <CameraProof3D size={32} />
                  <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                    Tap Camera or Pick Dummy Proof Below
                  </span>
                  <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                    Bay marker &amp; number plate must be visible
                  </span>
                </button>
              )}

              {/* Quick Sample Dummy Evidence Strip (3 Presets + Upload Tile) */}
              <div className="grid grid-cols-4 gap-2 pt-0.5">
                {DUMMY_EVIDENCE_PRESETS.map((preset) => {
                  const isActive = selectedPresetId === preset.id && !customPhotoUrl;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPresetPhoto(preset)}
                      className={`rounded-xl overflow-hidden border text-left transition-all press-scale cursor-pointer ${
                        isActive
                          ? 'border-[#04BB49] ring-2 ring-[#04BB49]/25 bg-white dark:bg-[#0B0F19]'
                          : 'border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0B0F19] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={preset.imageUrl}
                        alt={preset.tag}
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <span
                        className={`block px-1.5 py-1 text-[9.5px] font-extrabold truncate text-center ${
                          isActive
                            ? 'text-[#038334] dark:text-[#0ECD5A]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {preset.tag}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-xl border border-dashed border-slate-300 dark:border-white/20 bg-white dark:bg-[#0B0F19] hover:border-[#04BB49]/60 flex flex-col items-center justify-center gap-1 p-1.5 press-scale cursor-pointer"
                >
                  <FilePlus2 size={18} className="text-[#04BB49]" />
                  <span className="text-[9.5px] font-extrabold text-slate-700 dark:text-slate-200 text-center leading-tight">
                    Camera
                  </span>
                </button>
              </div>
            </section>

            {/* Step 3: HSRP License Plate Input + 1-Tap Scan */}
            <section className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between px-0.5">
                <label
                  htmlFor="offending-plate-input"
                  className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  2. Offending Vehicle Number
                </label>
                <span className="text-[10px] font-bold text-[#038334] dark:text-[#0ECD5A]">
                  Auto-detected from photo
                </span>
              </div>

              <div className="h-12 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-300/80 dark:border-white/15 focus-within:border-[#04BB49] focus-within:ring-4 focus-within:ring-[#04BB49]/15 flex items-center gap-1.5 overflow-hidden shadow-2xs">
                <div className="w-10 h-full bg-slate-900 dark:bg-white/10 text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-[8px] font-extrabold tracking-widest text-[#0ECD5A]">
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
                  className="flex-1 min-w-0 w-full h-full px-2 bg-transparent font-mono font-extrabold text-[14px] tracking-wide text-slate-900 dark:text-white placeholder:text-slate-400 outline-none uppercase"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowScanSheet(true)}
                  className="h-9 mr-1.5 px-2.5 rounded-xl bg-[#E8FBF0] hover:bg-[#D0F7E0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 text-[11px] font-extrabold flex items-center gap-1.5 whitespace-nowrap press-scale shrink-0 cursor-pointer"
                >
                  <PlateScanner3D size={15} />
                  <span>Scan Plate</span>
                </button>
              </div>
            </section>

            {/* Step 4: Quick Reason Chips (Zero typing needed!) */}
            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  3. Issue Type
                </span>
                <button
                  type="button"
                  onClick={() => setShowNoteInput((prev) => !prev)}
                  className="text-[11px] font-bold text-[#038334] dark:text-[#0ECD5A] cursor-pointer"
                >
                  {showNoteInput ? 'Hide note' : '+ Add note'}
                </button>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {VIOLATION_REASON_CHIPS.map((issue) => {
                  const selected = issue.id === selectedIssueId;
                  return (
                    <button
                      key={issue.id}
                      type="button"
                      onClick={() => setSelectedIssueId(issue.id)}
                      className={`h-9 px-3 rounded-full text-xs font-bold transition-all press-scale cursor-pointer ${
                        selected
                          ? 'bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]'
                          : 'bg-white dark:bg-[#0B0F19] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10'
                      }`}
                    >
                      {issue.label}
                    </button>
                  );
                })}
              </div>

              {showNoteInput && (
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Optional: e.g. Blocking rear exit since 7 PM"
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-[#04BB49]"
                />
              )}
            </section>

            {/* Minimal Visual 3-Step Protocol Strip */}
            <div className="p-3 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 grid grid-cols-3 gap-2 shadow-2xs">
              <div className="flex flex-col items-center text-center gap-1">
                <VehicleFastag3D size={20} />
                <span className="text-[10px] font-extrabold text-slate-800 dark:text-white leading-tight">
                  1. Flat Lookup
                </span>
                <span className="text-[9.5px] text-slate-400">3,428 units</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1 border-x border-slate-100 dark:border-white/10 px-1">
                <NotificationBell3D size={20} />
                <span className="text-[10px] font-extrabold text-slate-800 dark:text-white leading-tight">
                  2. Push &amp; SMS
                </span>
                <span className="text-[9.5px] text-slate-400">Anonymous</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <GuardClamp3D size={20} />
                <span className="text-[10px] font-extrabold text-slate-800 dark:text-white leading-tight">
                  3. 15m Clamp
                </span>
                <span className="text-[9.5px] text-slate-400">Gate 2 guard</span>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col gap-1.5 pt-1">
              <button
                type="submit"
                className="w-full h-12 rounded-2xl bg-[#04BB49] hover:bg-[#03963B] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#04BB49]/25 press-scale cursor-pointer transition-colors"
              >
                <Sparkles size={16} />
                <span>Send 15m Move Alert</span>
              </button>
              <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck size={12} className="text-[#04BB49]" />
                Your flat number stays hidden from the vehicle owner
              </span>
            </div>

            {/* Recent Resolved Logs (if any) */}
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
          /* Active Live Notice Countdown Card */
          <div className="flex flex-col gap-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-3xl bg-white dark:bg-[#0B0F19] border border-amber-300/80 dark:border-amber-700/60 shadow-sm flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant={activeNotice.guardEscalated ? 'crimson' : 'amber'} size="sm">
                  {activeNotice.guardEscalated ? 'Guard Dispatched' : '15m Notice Live'}
                </Badge>
                <span className="font-mono text-sm font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Clock size={14} />
                  <span>{formatCountdown(remainingSeconds)}</span>
                </span>
              </div>

              {/* Evidence Photo Thumbnail + Match Summary */}
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10">
                <img
                  src={activeNotice.photoUrl}
                  alt={activeNotice.photoTitle}
                  className="w-16 h-14 rounded-xl object-cover shrink-0 border border-slate-200/80 dark:border-white/10"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A] block">
                    #{activeNotice.id} • {activeNotice.issueLabel}
                  </span>
                  <h3 className="font-mono text-sm font-extrabold text-slate-900 dark:text-white truncate">
                    {activeNotice.plateNumber}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Owner matched: {activeNotice.matchedOwnerUnit}
                  </p>
                </div>
              </div>

              {/* SLA Progress Bar */}
              <div className="flex flex-col gap-1">
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#04BB49] to-amber-500 transition-all duration-500"
                    style={{ width: `${Math.max(8, progressPct)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>SMS &amp; App Push Delivered</span>
                  <span>
                    {activeNotice.guardEscalated ? 'Patrol Guard En Route' : 'Guard Standby'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleResolveActive}
                  className="w-full h-11 rounded-2xl bg-[#04BB49] hover:bg-[#03963B] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 press-scale cursor-pointer transition-colors"
                >
                  <CheckCircle2 size={15} />
                  <span>Car Has Moved • Close Notice</span>
                </button>

                {!activeNotice.guardEscalated ? (
                  <button
                    type="button"
                    onClick={handleEscalateGuard}
                    className="w-full h-11 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 press-scale cursor-pointer transition-colors"
                  >
                    <GuardClamp3D size={16} />
                    <span>Dispatch Gate 2 Patrol &amp; Clamp</span>
                  </button>
                ) : (
                  <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-xs font-bold text-red-700 dark:text-red-300 text-center">
                    Gate 2 Patrol Guard (Ramesh Singh) is en route to {activeNotice.bayLabel}.
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActiveNotice(null);
                    showToast('Notice cancelled');
                  }}
                  className="h-9 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>File another report</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Sheet: Instant AI Plate Scan Simulator */}
      {showScanSheet && (
        <PhoneBottomSheet onClose={() => setShowScanSheet(false)}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center shrink-0">
                <PlateScanner3D size={22} />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Quick Scan Vehicle Plate
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pick a spotted basement vehicle to auto-fill proof &amp; plate
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowScanSheet(false)}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 flex items-center justify-center press-scale cursor-pointer"
              aria-label="Close plate scanner"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {QUICK_SCAN_PLATES.map((scan) => {
              const preset = DUMMY_EVIDENCE_PRESETS.find((p) => p.id === scan.presetId);
              return (
                <button
                  key={scan.plate}
                  type="button"
                  onClick={() => {
                    setShowScanSheet(false);
                    if (preset) handleSelectPresetPhoto(preset);
                    else setOffendingPlate(scan.plate);
                  }}
                  className="p-3 rounded-2xl bg-slate-50 hover:bg-[#E8FBF0]/70 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/50 border border-slate-200/80 dark:border-white/10 text-left flex items-center justify-between gap-3 press-scale cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {preset && (
                      <img
                        src={preset.imageUrl}
                        alt={scan.plate}
                        className="w-12 h-10 rounded-xl object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-extrabold text-slate-900 dark:text-white block">
                        {scan.plate}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                        {scan.label}
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </PhoneBottomSheet>
      )}
    </div>
  );
};
