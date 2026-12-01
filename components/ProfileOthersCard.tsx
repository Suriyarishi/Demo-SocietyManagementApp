import React, { useState } from 'react';
import { ChevronRight, CheckCircle2, Copy, Star, X, MessageSquare } from 'lucide-react';
import { Button, Textarea } from './UIComponents';
import {
  OthersGrid3D,
  ShareNodes3D,
  FeedbackStar3D,
  PrivacyShield3D,
  type Icon3DProps,
} from './3d/Module3DIcons';

interface ProfileOthersCardProps {
  societyName: string;
  unit: string;
  onToast: (message: string) => void;
}

type ActiveModalType = 'share' | 'feedback' | 'policies' | null;

interface OthersMenuItem {
  id: Exclude<ActiveModalType, null>;
  title: string;
  subtitle: string;
  Icon3D: React.FC<Icon3DProps>;
  wellClass: string;
}

const OTHERS_MENU_ITEMS: OthersMenuItem[] = [
  {
    id: 'share',
    title: 'Share App',
    subtitle: 'Invite family members & neighbors to Hunt Lockdoor',
    Icon3D: ShareNodes3D,
    wellClass: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-800/40',
  },
  {
    id: 'feedback',
    title: 'App Feedback',
    subtitle: 'Rate your experience, suggest features or report issues',
    Icon3D: FeedbackStar3D,
    wellClass: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200/60 dark:border-amber-800/40',
  },
  {
    id: 'policies',
    title: 'App Policies',
    subtitle: 'Privacy Policy, Terms of Use & Perimeter Security SLA',
    Icon3D: PrivacyShield3D,
    wellClass: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-800/40',
  },
];

const FEEDBACK_TOPICS = ['Gate Speed', 'UI / Design', 'Feature Idea', 'Bug Report'];

const POLICY_ITEMS = [
  {
    title: 'Resident Data Privacy Policy',
    detail: 'Your unit records and visitor logs stay strictly isolated to your gated society.',
  },
  {
    title: 'Zero Advertising & Broker Protection',
    detail: 'Hunt Lockdoor never monetizes resident phone numbers or shares lead data.',
  },
  {
    title: 'AES-256 Gate Audit Compliance',
    detail: 'All gate knock consents, passes & receipts are cryptographically timestamped.',
  },
];

interface ModalShellProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBgClass: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  title,
  subtitle,
  icon,
  iconBgClass,
  onClose,
  children,
}) => (
  <div
    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
    onClick={onClose}
  >
    <div
      className="w-full max-w-[340px] p-5 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-800 shadow-2xl flex flex-col gap-3.5 text-left"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBgClass}`}>
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight truncate">
              {title}
            </h3>
            <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block truncate">
              {subtitle}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-500 flex items-center justify-center shrink-0"
          aria-label={`Close ${title}`}
        >
          <X size={15} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

export const ProfileOthersCard: React.FC<ProfileOthersCardProps> = ({
  societyName,
  unit,
  onToast,
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackTopic, setFeedbackTopic] = useState<string>('UI / Design');
  const [feedbackNotes, setFeedbackNotes] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const shareUrl = `https://huntlockdoor.app/invite/${societyName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 8)}-${unit.replace(/[^a-zA-Z0-9]/g, '').slice(-4)}`;

  const handleCopyShareLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
    onToast('Invite link copied to clipboard!');
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    onToast(`Thank you for your ${feedbackRating}★ feedback on ${feedbackTopic}!`);
    setFeedbackNotes('');
    setActiveModal(null);
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 px-1">
          <OthersGrid3D size={15} />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Others
          </span>
        </div>

        <div className="rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200/90 dark:border-obsidian-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-obsidian-800 text-xs">
          {OTHERS_MENU_ITEMS.map(({ id, title, subtitle, Icon3D, wellClass }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveModal(id)}
              className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-obsidian-850 transition-colors text-left press-scale"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${wellClass}`}>
                  <Icon3D size={21} />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 dark:text-white leading-tight">
                    {title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight size={15} className="text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {activeModal === 'share' && (
        <ModalShell
          title="Share Hunt Lockdoor"
          subtitle={`${unit} • ${societyName}`}
          icon={<ShareNodes3D size={22} />}
          iconBgClass="bg-emerald-50 dark:bg-emerald-950/40"
          onClose={() => setActiveModal(null)}
        >
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-slate-700 dark:text-slate-300 truncate">
              {shareUrl}
            </span>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="px-2.5 py-1.5 rounded-xl bg-cobalt-600 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 press-scale"
            >
              {copiedLink ? <CheckCircle2 size={13} /> : <Copy size={13} />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="whatsapp"
              size="sm"
              onClick={() => {
                onToast('Opened WhatsApp resident invite preview!');
                setActiveModal(null);
              }}
            >
              Share on WhatsApp
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setActiveModal(null)}>
              Done
            </Button>
          </div>
        </ModalShell>
      )}

      {activeModal === 'feedback' && (
        <ModalShell
          title="App Feedback"
          subtitle="Help us improve Hunt Lockdoor OS"
          icon={<FeedbackStar3D size={22} />}
          iconBgClass="bg-amber-50 dark:bg-amber-950/40"
          onClose={() => setActiveModal(null)}
        >
          <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-3.5">
            <div className="flex items-center justify-center gap-2 py-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFeedbackRating(star)}
                  className="p-1 press-scale transition-transform hover:scale-110"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    size={26}
                    className={
                      star <= feedbackRating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300 dark:text-slate-600'
                    }
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FEEDBACK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setFeedbackTopic(topic)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                    feedbackTopic === topic
                      ? 'border-cobalt-600 bg-cobalt-50 dark:bg-cobalt-950/50 text-cobalt-700 dark:text-cobalt-300'
                      : 'border-slate-200 dark:border-obsidian-750 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <Textarea
              rows={3}
              value={feedbackNotes}
              onChange={(e) => setFeedbackNotes(e.target.value)}
              placeholder="Share what you love or anything we should polish..."
            />

            <Button type="submit" size="md" icon={MessageSquare}>
              Submit Feedback
            </Button>
          </form>
        </ModalShell>
      )}

      {activeModal === 'policies' && (
        <ModalShell
          title="App Policies"
          subtitle="Updated Dec 2026 • Perimeter v2.4"
          icon={<PrivacyShield3D size={22} />}
          iconBgClass="bg-emerald-50 dark:bg-emerald-950/40"
          onClose={() => setActiveModal(null)}
        >
          <div className="flex flex-col gap-2 text-xs">
            {POLICY_ITEMS.map((policy) => (
              <div
                key={policy.title}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/70 dark:border-obsidian-750"
              >
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                  {policy.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {policy.detail}
                </p>
              </div>
            ))}
          </div>

          <Button type="button" size="sm" onClick={() => setActiveModal(null)}>
            I Understand
          </Button>
        </ModalShell>
      )}
    </>
  );
};
