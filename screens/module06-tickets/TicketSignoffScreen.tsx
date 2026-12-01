import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Heart, Star } from 'lucide-react';
import { Button } from '../../components/UIComponents';
import { FeedbackStar3D, PrivacyShield3D } from '../../components/3d/Module3DIcons';
import { getTicketCategoryIcon, type MaintenanceTicket } from './ticketData';

interface TicketSignoffScreenProps {
  ticket: MaintenanceTicket;
  onBack?: () => void;
  onFinishSignoff?: (reviewData: any) => void;
  onSubmitSignoff?: (reviewData: any) => void;
  onReopenTicket?: () => void;
}

const HIGHLIGHTS = ['Punctual', 'Clean Area', 'Fixed Fast', 'Professional'];
const TIP_AMOUNTS = [0, 30, 50, 100];
const RATING_LABELS = ['', 'Poor Fix', 'Fair', 'Good Service', 'Very Good', 'Flawless Fix'];

export const TicketSignoffScreen: React.FC<TicketSignoffScreenProps> = ({
  ticket,
  onBack,
  onFinishSignoff,
  onSubmitSignoff,
  onReopenTicket,
}) => {
  const [satisfaction, setSatisfaction] = useState<'satisfied' | 'unsatisfied'>('satisfied');
  const [rating, setRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Punctual', 'Fixed Fast']);
  const [selectedTip, setSelectedTip] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const techName =
    ticket.technician?.name ||
    (ticket.assigneeName && ticket.assigneeName !== 'NA' ? ticket.assigneeName : 'Facility Staff');
  const CategoryIcon3D = getTicketCategoryIcon(ticket.category);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      (onFinishSignoff ?? onSubmitSignoff)?.({
        ticketId: ticket.id,
        satisfaction,
        rating,
        selectedTags,
        tip: selectedTip,
        comment: `${RATING_LABELS[rating]} • ${selectedTags.join(', ')}`,
      });
    }, 550);
  };

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-6 text-left animate-in fade-in duration-300">
      <div className="flex flex-col gap-3.5">
        {/* Clean Sticky Header Bar */}
        <div className="px-4 py-2.5 glass-dock sticky top-0 z-30 flex items-center justify-between gap-2">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
              aria-label="Back to Ticket Details"
              title="Back"
            >
              <ArrowLeft size={17} strokeWidth={2.4} />
            </button>
          ) : (
            <div className="w-9 shrink-0" />
          )}

          <div className="text-center min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Sign Off &amp; Rate
            </h2>
            <span className="text-[10.5px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 block">
              #{ticket.id} Verification
            </span>
          </div>

          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/40 flex items-center justify-center shrink-0">
            <PrivacyShield3D size={22} />
          </div>
        </div>

        <div className="px-4 flex flex-col gap-3.5">
          {/* Compact Ticket Summary Card */}
          <div className="p-3.5 rounded-2xl glass-card flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 flex items-center justify-center shrink-0">
                <CategoryIcon3D size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {ticket.title}
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate mt-0.5">
                  Technician: {techName}
                </span>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 text-[10.5px] font-extrabold whitespace-nowrap shrink-0">
              Work Done
            </span>
          </div>

          {/* Minimal Segmented Resolution Choice */}
          <div className="p-1 rounded-2xl glass-pill grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setSatisfaction('satisfied')}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all press-scale whitespace-nowrap ${
                satisfaction === 'satisfied'
                  ? 'bg-[#04BB49] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              ✓ Fixed Satisfactorily
            </button>

            <button
              type="button"
              onClick={() => {
                setSatisfaction('unsatisfied');
                if (onReopenTicket) {
                  onReopenTicket();
                } else {
                  onBack?.();
                }
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all press-scale whitespace-nowrap ${
                satisfaction === 'unsatisfied'
                  ? 'bg-crimson-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-crimson-600 dark:hover:text-crimson-400'
              }`}
            >
              ✕ Re-open Issue
            </button>
          </div>

          {/* Unified Quality Rating + Minimal 2x2 Compliment Card */}
          <div className="p-4 rounded-3xl glass-card flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <FeedbackStar3D size={16} />
                <span>Service Quality</span>
              </span>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                {RATING_LABELS[rating]}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2.5 py-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform press-scale"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    size={28}
                    className={
                      star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300 dark:text-slate-600'
                    }
                  />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-col gap-2">
              <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                What went well?
              </span>
              <div className="grid grid-cols-2 gap-2">
                {HIGHLIGHTS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all press-scale border truncate ${
                        isSelected
                          ? 'border-cobalt-600 bg-cobalt-50/80 dark:bg-cobalt-950/50 text-cobalt-700 dark:text-cobalt-300 font-bold'
                          : 'border-slate-200/80 dark:border-obsidian-750 bg-slate-50/70 dark:bg-obsidian-850/60 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compact Optional Appreciation Tip Strip */}
          <div className="p-3.5 rounded-2xl glass-card flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 truncate">
                <Heart size={13} className="text-crimson-500 fill-crimson-500 shrink-0" />
                <span className="truncate">Tip for {techName}</span>
              </span>
              <span className="text-[10.5px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                Optional • 100% Staff
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {TIP_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedTip(amt)}
                  className={`py-2 rounded-xl text-xs font-mono font-bold transition-all border press-scale ${
                    selectedTip === amt
                      ? 'border-cobalt-600 bg-cobalt-50 dark:bg-cobalt-950/60 text-cobalt-700 dark:text-cobalt-300'
                      : 'glass-pill text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {amt === 0 ? 'None' : `₹${amt}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Signoff Action */}
      <div className="px-4 pt-4">
        <Button
          onClick={handleSubmit}
          isLoading={isSubmitting}
          icon={CheckCircle2}
          iconPosition="left"
          size="lg"
        >
          Approve &amp; Close Ticket
        </Button>
      </div>
    </div>
  );
};
