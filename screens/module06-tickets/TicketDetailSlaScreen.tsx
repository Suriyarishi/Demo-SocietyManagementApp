import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Phone,
  MessageSquare,
  CheckCircle2,
  Star,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import { Badge, Button } from '../../components/UIComponents';
import {
  AttachClip3D,
  CommentBubble3D,
  VisibilityGlobe3D,
  VisibilityLock3D,
  VoiceMic3D,
  UrgentSiren3D,
} from '../../components/3d/Module3DIcons';
import {
  TICKET_STATUS_META,
  getTicketCategoryIcon,
  type MaintenanceTicket,
  type TicketActivityItem,
} from './ticketData';

interface TicketDetailSlaScreenProps {
  ticket: MaintenanceTicket;
  onBack: () => void;
  onProceedToSignoff: () => void;
  onEscalate: () => void;
  onAddComment?: (
    ticketId: string,
    commentText: string,
    options?: { hasAttachment?: boolean; hasVoiceNote?: boolean }
  ) => void;
  onReopenTicket?: (ticketId: string) => void;
}

export const TicketDetailSlaScreen: React.FC<TicketDetailSlaScreenProps> = ({
  ticket,
  onBack,
  onProceedToSignoff,
  onEscalate,
  onAddComment,
  onReopenTicket,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [escalated, setEscalated] = useState<boolean>(false);
  const [replyText, setReplyText] = useState<string>('');
  const [replyHasAttachment, setReplyHasAttachment] = useState<boolean>(false);
  const [replyHasVoice, setReplyHasVoice] = useState<boolean>(false);
  const [localComments, setLocalComments] = useState<TicketActivityItem[]>([]);
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const handleEscalate = () => {
    setEscalated(true);
    onEscalate();
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = replyText.trim();
    if (!cleanText && !replyHasAttachment && !replyHasVoice) return;

    const messageBody =
      cleanText ||
      (replyHasVoice ? 'Voice reply attached by resident' : 'Photo/document attachment added');

    if (onAddComment) {
      onAddComment(ticket.id, messageBody, {
        hasAttachment: replyHasAttachment,
        hasVoiceNote: replyHasVoice,
      });
    } else {
      const nowStr = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setLocalComments((prev) => [
        ...prev,
        {
          id: `loc_${Date.now()}`,
          actorName: 'Suriya K',
          actorRole: `(${ticket.unitOrArea})`,
          timestamp: `${nowStr} | Today`,
          message: messageBody,
          type: 'comment',
          hasAttachment: replyHasAttachment,
          hasVoiceNote: replyHasVoice,
        },
      ]);
    }

    setReplyText('');
    setReplyHasAttachment(false);
    setReplyHasVoice(false);
    showToast('Comment posted to ticket activity feed');
  };

  const statusMeta = TICKET_STATUS_META[ticket.status] ?? TICKET_STATUS_META.open;
  const CategoryIcon3D = getTicketCategoryIcon(ticket.category);
  const mergedActivity = [...(ticket.activityLog ?? []), ...localComments];
  const displayResponsesCount = ticket.responsesCount + localComments.length;
  const isResolvedOrClosed =
    statusMeta.filterGroup === 'resolved' || statusMeta.filterGroup === 'auto_closed';

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-4 text-left animate-in fade-in duration-300 relative">
      {toastMsg && (
        <div className="absolute top-14 left-4 right-4 z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-slate-700 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top duration-200">
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
          <span className="flex-1 text-[11px] leading-tight">{toastMsg}</span>
        </div>
      )}

      <div className="flex flex-col gap-4 p-4">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
            aria-label="Back"
            title="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.4} />
          </button>
          <span className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
            Ticket Details
          </span>
          <button
            type="button"
            onClick={() =>
              showToast(`Calling Society Facility Desk (+91 98450 11223)...`)
            }
            className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0"
            title="Call Facility Manager"
            aria-label="Call Facility Manager"
          >
            <Phone size={17} />
          </button>
        </div>

        {/* Parameter Metadata Hero Card (All Reference Fields inside Hunt Lockdoor Glass Design) */}
        <div className="p-4 rounded-3xl glass-card-elevated flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 flex items-center justify-center shrink-0">
                <CategoryIcon3D size={24} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[11px] font-bold text-cobalt-600 dark:text-cobalt-400 block">
                  Ticket ID: {ticket.id}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                    {ticket.categoryLabel}
                  </h2>
                  {ticket.priority === 'emergency' && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-crimson-500/15 text-crimson-600 dark:text-crimson-400 text-[9px] font-extrabold uppercase">
                      <UrgentSiren3D size={11} />
                      Urgent
                    </span>
                  )}
                </div>
              </div>
            </div>

            <Badge variant={statusMeta.badgeVariant} size="sm">
              {statusMeta.label}
            </Badge>
          </div>

          <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
            {ticket.createdAt}
          </span>

          <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
            {ticket.description}
          </p>

          <div className="flex items-center justify-between gap-2 text-xs pt-0.5">
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              Location : <strong className="text-slate-900 dark:text-white font-bold">{ticket.unitOrArea}</strong>
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-right">
              Assignee:{' '}
              <strong className="text-slate-900 dark:text-white font-bold block sm:inline">
                {ticket.assigneeName || ticket.technician?.name || 'NA'}
              </strong>
            </span>
          </div>

          {/* Visibility Badge + Meta Summary Row */}
          <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-200/70 dark:border-white/10 text-[11px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl glass-pill font-bold text-slate-700 dark:text-slate-200">
              {ticket.scope === 'personal' ? (
                <>
                  <VisibilityLock3D size={14} />
                  <span>Personal ( Only Me )</span>
                </>
              ) : (
                <>
                  <VisibilityGlobe3D size={14} />
                  <span>Community</span>
                </>
              )}
            </span>

            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
              <CommentBubble3D size={15} />
              <span>
                {displayResponsesCount} {displayResponsesCount === 1 ? 'Response' : 'Responses'}
              </span>
            </span>
          </div>

          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            Created By :{' '}
            <strong className="text-slate-700 dark:text-slate-200 font-semibold">
              {ticket.createdBy.name} , {ticket.createdBy.unit}
            </strong>
          </div>
        </div>

        {/* SLA Countdown Timer Card (Lockdoor-Primary #04BB49 Gradient in Light Theme) */}
        {!isResolvedOrClosed && (
          <div className="p-4 rounded-3xl bg-gradient-to-br from-[#12D05B] via-[#04BB49] to-[#029D3C] dark:from-obsidian-900 dark:via-obsidian-950 dark:to-black text-white border border-[#BDEBD9]/50 dark:border-obsidian-800 shadow-[0_12px_28px_-6px_rgba(4,187,73,0.3)] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-white/95 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <Clock size={13} />
                <span>SLA Resolution Clock</span>
              </span>
              <span className="text-xs font-mono font-bold text-white dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-emerald-400 animate-pulse" />
                On Track
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold font-mono text-white tracking-tight">
                {ticket.slaTimeStr || '01h 28m SLA'}
              </span>
            </div>

            <div className="mt-2.5 w-full bg-white/25 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-white dark:bg-emerald-500 h-full w-[65%] rounded-full" />
            </div>
          </div>
        )}

        {/* Assigned Technician Card (when assigned) */}
        {ticket.technician && !isResolvedOrClosed && (
          <div className="p-4 rounded-3xl glass-card flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-cobalt-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md shadow-cobalt-600/25">
                {ticket.technician.avatar}
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
                  {ticket.technician.name}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {ticket.technician.role}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5 text-[11px]">
                  <span className="flex items-center text-amber-500 font-bold">
                    <Star size={11} className="fill-current mr-0.5" />
                    {ticket.technician.rating}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    ✓ Society Certified
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  showToast(`Calling ${ticket.technician?.name} (+91 ${ticket.technician?.phone})...`)
                }
                className="w-9 h-9 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-sm press-scale"
                title="Call Technician"
              >
                <Phone size={15} />
              </button>
              <button
                type="button"
                onClick={() => showToast(`Opening chat with ${ticket.technician?.name}...`)}
                className="w-9 h-9 rounded-xl glass-pill text-slate-700 dark:text-slate-200 flex items-center justify-center press-scale"
                title="Chat"
              >
                <MessageSquare size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Attached Resident Voice Memo (when attached) */}
        {ticket.hasVoiceNote && (
          <div className="p-3.5 rounded-3xl glass-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="w-10 h-10 rounded-2xl bg-cobalt-600 text-white flex items-center justify-center press-scale shadow-sm"
                aria-label="Play Voice Note"
              >
                <Play size={16} className={isPlayingAudio ? 'animate-pulse text-amber-300' : ''} />
              </button>
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  Resident Audio Note (0:18s)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isPlayingAudio ? 'Playing audio explanation...' : 'Tap to listen to issue memo'}
                </span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-cobalt-600 dark:text-cobalt-400">
              {isPlayingAudio ? '0:07 / 0:18' : '0:18'}
            </span>
          </div>
        )}

        {/* ========================================================
            COMMENTS & ACTIVITY TIMELINE FEED (Reference Parameters)
            ======================================================== */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <CommentBubble3D size={15} />
              <span>COMMENTS & ACTIVITY ({mergedActivity.length})</span>
            </span>
          </div>

          <div className="rounded-3xl glass-card overflow-hidden divide-y divide-slate-200/70 dark:divide-white/10">
            {mergedActivity.length > 0 ? (
              mergedActivity.map((item) => (
                <div key={item.id} className="p-4 flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-obsidian-800 border border-slate-200/80 dark:border-obsidian-700 flex items-center justify-center font-bold text-[11px] text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                    {item.actorName
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')
                      .toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 dark:text-white block leading-tight">
                          {item.actorName}
                        </span>
                        <span className="text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400 block">
                          {item.actorRole}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 shrink-0 text-right">
                        {item.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                      {item.message}
                    </p>

                    {item.commentNote && (
                      <div className="mt-1.5 p-2.5 rounded-xl bg-slate-100/80 dark:bg-obsidian-850/90 border border-slate-200/70 dark:border-obsidian-750 text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                        Comment : {item.commentNote}
                      </div>
                    )}

                    {(item.hasAttachment || item.hasVoiceNote) && (
                      <div className="flex items-center gap-2 mt-1.5">
                        {item.hasAttachment && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg glass-pill text-[10px] font-semibold">
                            <AttachClip3D size={11} /> Photo Attached
                          </span>
                        )}
                        {item.hasVoiceNote && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg glass-pill text-[10px] font-semibold">
                            <VoiceMic3D size={11} /> Voice Reply
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-5 text-center text-xs text-slate-500 dark:text-slate-400">
                No responses or state updates yet. Use the reply box below to message the helpdesk.
              </div>
            )}
          </div>
        </div>

        {/* Signoff / Re-open / Escalation Actions */}
        <div className="pt-2 flex flex-col gap-2">
          {!isResolvedOrClosed ? (
            <>
              <Button
                onClick={onProceedToSignoff}
                icon={CheckCircle2}
                iconPosition="left"
                size="lg"
              >
                Confirm Work & Sign Off
              </Button>
              <button
                type="button"
                onClick={handleEscalate}
                disabled={escalated}
                className="py-2.5 rounded-2xl glass-pill text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-crimson-600 dark:hover:text-crimson-400 transition-colors"
              >
                {escalated ? '✓ Escalated to Association Committee' : 'Escalate Delay to Society Committee'}
              </button>
            </>
          ) : (
            <Button
              variant="outline"
              onClick={() => {
                onReopenTicket?.(ticket.id);
                showToast(`Re-opening complaint #${ticket.id} with priority SLA...`);
              }}
              icon={RotateCcw}
              iconPosition="left"
              size="md"
            >
              Re-open This Complaint
            </Button>
          )}
        </div>
      </div>

      {/* ========================================================
          STICKY REPLY COMPOSER BAR ("Reply to this issue...")
          ======================================================== */}
      <form
        onSubmit={handleSendReply}
        className="sticky bottom-0 left-0 right-0 z-30 px-4 py-2.5 glass-dock border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2"
      >
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Reply to this issue..."
          className="flex-1 h-11 px-4 rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-cobalt-600"
        />

        <button
          type="button"
          onClick={() => setReplyHasAttachment((v) => !v)}
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 press-scale transition-all ${
            replyHasAttachment
              ? 'border-cobalt-500 bg-cobalt-500/15'
              : 'glass-pill border-slate-200/80 dark:border-obsidian-750'
          }`}
          title="Attach Photo/File"
          aria-label="Attach file"
        >
          <AttachClip3D size={18} />
        </button>

        <button
          type="button"
          onClick={() => setReplyHasVoice((v) => !v)}
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 press-scale transition-all ${
            replyHasVoice
              ? 'border-emerald-500 bg-emerald-500/15'
              : 'glass-pill border-slate-200/80 dark:border-obsidian-750'
          }`}
          title="Attach Voice Note"
          aria-label="Attach voice note"
        >
          <VoiceMic3D size={18} />
        </button>

        <button
          type="submit"
          className="w-11 h-11 rounded-2xl bg-cobalt-600 hover:bg-cobalt-700 text-white flex items-center justify-center shrink-0 shadow-sm press-scale transition-colors"
          aria-label="Send Reply"
          title="Send Reply"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};
