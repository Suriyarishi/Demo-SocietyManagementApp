import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import { Button, Select, Textarea, StepProgress } from '../../components/UIComponents';
import {
  AttachClip3D,
  UrgentSiren3D,
  VisibilityGlobe3D,
  VisibilityLock3D,
  VoiceMic3D,
} from '../../components/3d/Module3DIcons';
import {
  TICKET_CATEGORIES,
  TICKET_LOCATIONS,
  getTicketCategoryIcon,
  type TicketCategory,
  type TicketScope,
} from './ticketData';

export interface TicketFormData {
  scope: TicketScope;
  category: TicketCategory;
  location: string;
  title: string;
  description: string;
  priority: 'standard' | 'emergency';
  isUrgent: boolean;
  hasPhoto: boolean;
  hasVoiceNote: boolean;
  attachments: string[];
}

interface CreateTicketScreenProps {
  onBack: () => void;
  defaultLocation?: string;
  onSubmitTicket: (data: TicketFormData) => void;
}

export const CreateTicketScreen: React.FC<CreateTicketScreenProps> = ({
  onBack,
  defaultLocation = 'TOWER-10-G003',
  onSubmitTicket,
}) => {
  const [scope, setScope] = useState<TicketScope>('personal');
  const [category, setCategory] = useState<TicketCategory>('plumbing');
  const [location, setLocation] = useState<string>(defaultLocation);
  const [description, setDescription] = useState<string>(
    'Water leakage near the master bathroom inlet valve. Please send a plumber to inspect and replace the washer.'
  );
  const [descriptionError, setDescriptionError] = useState<string>('');
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [attachments, setAttachments] = useState<string[]>(['pipe_valve_photo_01.jpg']);
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [hasVoiceNote, setHasVoiceNote] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const SelectedCategoryIcon3D = getTicketCategoryIcon(category);

  const handleToggleVoice = () => {
    if (!isRecordingVoice && !hasVoiceNote) {
      setIsRecordingVoice(true);
      setTimeout(() => {
        setIsRecordingVoice(false);
        setHasVoiceNote(true);
      }, 1200);
    } else {
      setHasVoiceNote(false);
    }
  };

  const handleAddAttachment = () => {
    if (attachments.length < 3) {
      const sampleNames = [
        'pipe_valve_photo_01.jpg',
        'wall_seepage_angle_02.jpg',
        'utility_panel_03.jpg',
      ];
      setAttachments([...attachments, sampleNames[attachments.length]]);
    } else {
      setAttachments([]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDesc = description.trim();
    if (!cleanDesc) {
      setDescriptionError('Description is mandatory to log your complaint.');
      return;
    }

    setDescriptionError('');
    setIsSubmitting(true);
    const derivedTitle = cleanDesc.split(/[.!?\n]/)[0].trim().slice(0, 64) || 'Maintenance Request';

    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitTicket({
        scope,
        category,
        location,
        title: derivedTitle,
        description: cleanDesc,
        priority: isUrgent ? 'emergency' : 'standard',
        isUrgent,
        hasPhoto: attachments.length > 0,
        hasVoiceNote,
        attachments,
      });
    }, 550);
  };

  return (
    <div className="w-full min-h-full flex flex-col justify-between p-4 pb-6 text-left animate-in fade-in duration-300">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
            aria-label="Back to Complaints and Tickets"
            title="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.4} />
          </button>
          <div className="w-44">
            <StepProgress currentStep={1} totalSteps={2} stepLabels={['Ticket Details', 'Assign']} />
          </div>
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0"
          >
            Cancel
          </button>
        </div>

        {/* Title */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Create Ticket
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Logged directly into the Hunt Lockdoor society helpdesk with live SLA tracking.
          </p>
        </div>

        {/* Parameter 1: Complaint Visibility (Personal Only Me vs Community All) */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 tracking-wider uppercase">
            Complaint Visibility
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setScope('personal')}
              className={`p-3.5 rounded-2xl border transition-all text-left flex items-center gap-3 press-scale ${
                scope === 'personal'
                  ? 'border-cobalt-600 dark:border-cobalt-500 bg-cobalt-50/50 dark:bg-cobalt-950/40 ring-1 ring-cobalt-500/30'
                  : 'glass-card hover:border-slate-300 dark:hover:border-obsidian-700'
              }`}
            >
              <div className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center shrink-0">
                <VisibilityLock3D size={20} />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                  Personal (Only Me)
                </span>
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400">Private Unit</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setScope('common')}
              className={`p-3.5 rounded-2xl border transition-all text-left flex items-center gap-3 press-scale ${
                scope === 'common'
                  ? 'border-cobalt-600 dark:border-cobalt-500 bg-cobalt-50/50 dark:bg-cobalt-950/40 ring-1 ring-cobalt-500/30'
                  : 'glass-card hover:border-slate-300 dark:hover:border-obsidian-700'
              }`}
            >
              <div className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center shrink-0">
                <VisibilityGlobe3D size={20} />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                  Community (All)
                </span>
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400">Shared Area</span>
              </div>
            </button>
          </div>
        </div>

        {/* Parameter 2: Select Category (Dropdown + 3D Category Quick Chips) */}
        <div className="flex flex-col gap-2.5">
          <Select
            label="Select Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as TicketCategory)}
            prefixElement={<SelectedCategoryIcon3D size={20} />}
          >
            {TICKET_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id} className="bg-white dark:bg-obsidian-900">
                {cat.label}
              </option>
            ))}
          </Select>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {TICKET_CATEGORIES.map((cat) => {
              const Icon3D = cat.Icon3D;
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`shrink-0 px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-[11px] font-bold transition-all press-scale ${
                    isSelected
                      ? 'border-cobalt-600 dark:border-cobalt-500 bg-cobalt-50/70 dark:bg-cobalt-950/40 text-cobalt-700 dark:text-cobalt-300'
                      : 'glass-card text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon3D size={16} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Parameter 3: Location / Flat Unit */}
        <Select
          label="Location / Flat Unit"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          prefixElement={<MapPin size={16} />}
        >
          {TICKET_LOCATIONS.map((loc) => (
            <option key={loc} value={loc} className="bg-white dark:bg-obsidian-900">
              {loc}
            </option>
          ))}
        </Select>

        {/* Parameter 4: Description (mandatory) */}
        <Textarea
          label="Description (mandatory) *"
          rows={3}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (descriptionError) setDescriptionError('');
          }}
          error={descriptionError}
          placeholder="Describe the issue clearly for the society helpdesk team..."
        />

        {/* Parameter 5 & 6: This is Urgent Checkbox + Voice Memo & File Attachment Controls */}
        <div className="p-3.5 rounded-2xl glass-card flex items-center justify-between gap-3">
          <button
            type="button"
            role="checkbox"
            aria-checked={isUrgent}
            onClick={() => setIsUrgent((prev) => !prev)}
            className="flex items-center gap-2.5 text-left press-scale flex-1 min-w-0"
          >
            <div
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                isUrgent
                  ? 'bg-crimson-600 border-crimson-600 text-white'
                  : 'border-slate-300 dark:border-obsidian-700 bg-white dark:bg-obsidian-900'
              }`}
            >
              {isUrgent && <CheckCircle2 size={13} />}
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <UrgentSiren3D size={18} />
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                  This is Urgent
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  {isUrgent ? '2h Priority SLA' : '24h Standard SLA'}
                </span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleVoice}
              title={hasVoiceNote ? 'Remove Voice Memo' : 'Record Voice Memo'}
              aria-label="Record Voice Memo"
              className={`w-11 h-11 rounded-2xl border flex items-center justify-center transition-all press-scale ${
                isRecordingVoice
                  ? 'border-crimson-500 bg-crimson-500/15 animate-pulse'
                  : hasVoiceNote
                  ? 'border-emerald-500 bg-emerald-500/15'
                  : 'glass-pill hover:border-cobalt-400'
              }`}
            >
              <VoiceMic3D size={22} />
            </button>

            <button
              type="button"
              onClick={handleAddAttachment}
              title={`Attach Image or File (${attachments.length}/3)`}
              aria-label="Attach File"
              className={`relative w-11 h-11 rounded-2xl border flex items-center justify-center transition-all press-scale ${
                attachments.length > 0
                  ? 'border-cobalt-500 bg-cobalt-500/15'
                  : 'glass-pill hover:border-cobalt-400'
              }`}
            >
              <AttachClip3D size={22} />
              {attachments.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cobalt-600 text-white text-[9px] font-bold flex items-center justify-center">
                  {attachments.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active Voice / Photo Evidence Chips */}
        {(hasVoiceNote || attachments.length > 0) && (
          <div className="flex flex-col gap-1.5 -mt-2">
            {hasVoiceNote && (
              <div className="p-2 px-3 rounded-xl glass-card flex items-center justify-between text-xs text-slate-700 dark:text-slate-200">
                <span className="flex items-center gap-2">
                  <VoiceMic3D size={15} />
                  <span className="font-semibold">Voice Note Attached (0:14s)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setHasVoiceNote(false)}
                  className="text-slate-400 hover:text-crimson-500 p-1"
                  aria-label="Remove voice note"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {attachments.map((fileName, idx) => (
              <div
                key={fileName}
                className="p-2 px-3 rounded-xl glass-card flex items-center justify-between text-xs text-slate-700 dark:text-slate-200"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                  <span className="truncate font-medium">{fileName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAttachments(attachments.filter((_, i) => i !== idx))}
                  className="text-slate-400 hover:text-crimson-500 p-1 shrink-0"
                  aria-label={`Remove ${fileName}`}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Primary CTA */}
        <div className="pt-2 pb-2 mt-auto">
          <Button
            type="submit"
            isLoading={isSubmitting}
            icon={ChevronRight}
            iconPosition="right"
            size="lg"
          >
            Log Ticket
          </Button>
        </div>
      </form>
    </div>
  );
};
