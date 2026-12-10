import React, { useState } from 'react';
import {
  Plus,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { Badge, Button } from '../../components/UIComponents';
import { ExpressToolbox3D } from '../../components/3d/Vector3DElements';
import {
  CleaningSparkle3D,
  SearchOrb3D,
  CommentBubble3D,
  VisibilityLock3D,
  VisibilityGlobe3D,
  UrgentSiren3D,
  PrivacyShield3D,
  TicketSla3D,
} from '../../components/3d/Module3DIcons';
import {
  SAMPLE_TICKETS,
  STATUS_FILTER_OPTIONS,
  TICKET_STATUS_META,
  getTicketCategoryIcon,
  type MaintenanceTicket,
  type TicketActivityItem,
  type TicketStatus,
} from './ticketData';

export { SAMPLE_TICKETS, type MaintenanceTicket, type TicketActivityItem, type TicketStatus };

interface HelpdeskHubScreenProps {
  onBack?: () => void;
  tickets?: MaintenanceTicket[];
  onRaiseTicket: () => void;
  onSelectTicket: (ticket: MaintenanceTicket) => void;
  onOpenExpressServices: () => void;
  onOpenSearch?: () => void;
}

export const HelpdeskHubScreen: React.FC<HelpdeskHubScreenProps> = ({
  onBack,
  tickets = SAMPLE_TICKETS,
  onRaiseTicket,
  onSelectTicket,
  onOpenExpressServices,
  onOpenSearch,
}) => {
  const [scopeTab, setScopeTab] = useState<'personal' | 'common' | 'all'>('personal');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [createdByMeOnly, setCreatedByMeOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const personalTickets = tickets.filter((t) => t.scope === 'personal');
  const communityTickets = tickets.filter((t) => t.scope === 'common');

  const filteredTickets = tickets.filter((t) => {
    const matchesScope = scopeTab === 'all' || t.scope === scopeTab;
    const normalizedGroup = TICKET_STATUS_META[t.status]?.filterGroup ?? 'open';
    const matchesStatus = statusFilter === 'all' || normalizedGroup === statusFilter;
    const matchesCreatedByMe =
      scopeTab === 'personal' || !createdByMeOnly || Boolean(t.createdBy?.isMe);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q) ||
      t.categoryLabel.toLowerCase().includes(q) ||
      t.unitOrArea.toLowerCase().includes(q) ||
      t.createdBy.name.toLowerCase().includes(q);
    return matchesScope && matchesStatus && matchesCreatedByMe && matchesSearch;
  });

  const activeCount = tickets.filter((t) => {
    const grp = TICKET_STATUS_META[t.status]?.filterGroup;
    return grp === 'open' || grp === 'in_progress';
  }).length;
  const resolvedCount = tickets.filter((t) => {
    const grp = TICKET_STATUS_META[t.status]?.filterGroup;
    return grp === 'resolved' || grp === 'auto_closed';
  }).length;

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-24 text-left animate-in fade-in duration-300">
      <div className="flex flex-col gap-4">
        {/* ========================================================
            1. FROSTED GLASSPHISM HEADER
            ======================================================== */}
        <div className="px-4 py-2.5 bg-[#E0FFE9]/95 dark:bg-obsidian-900/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-obsidian-800 sticky top-0 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="w-9 h-9 rounded-xl bg-[#FEFEFE] hover:bg-[#EAF9F3] dark:bg-obsidian-800 dark:hover:bg-obsidian-750 flex items-center justify-center text-[#1A1A1A] dark:text-slate-200 transition-colors border border-[#BDEBD9] dark:border-obsidian-700 press-scale shrink-0"
                title="Back to Previous Screen"
                aria-label="Back"
              >
                <ArrowLeft size={17} strokeWidth={2.4} />
              </button>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#04BB49] animate-pulse" />
                <span className="text-[10px] font-bold text-[#04BB49] dark:text-emerald-400 uppercase tracking-widest truncate">
                  FACILITY HELPDESK
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#1A1A1A] dark:text-white tracking-tight truncate">
                Complaints & Tickets
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-8 h-8 rounded-xl bg-[#FEFEFE] hover:bg-[#EAF9F3] dark:bg-obsidian-800 dark:hover:bg-[#0A2E18] border border-[#BDEBD9] dark:border-obsidian-700 flex items-center justify-center press-scale shrink-0"
                title="Search tickets & services"
                aria-label="Search Helpdesk"
              >
                <SearchOrb3D size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={onOpenExpressServices}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FEFEFE] hover:bg-[#EAF9F3] dark:bg-obsidian-800 border border-[#BDEBD9] dark:border-obsidian-700 text-xs font-bold text-[#04BB49] dark:text-emerald-400 hover:scale-105 transition-all press-scale shadow-xs shrink-0"
            >
              <CleaningSparkle3D size={16} />
              <span className="text-[11px]">Home Services</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            2. SLA STATUS METRICS HERO (REDESIGNED KPI BENTO CARD)
            ======================================================== */}
        <div className="px-4">
          <div className="p-4 rounded-3xl glass-card-elevated text-left relative overflow-hidden flex flex-col gap-3.5">
            {/* Top Emerald/Gold Accent Strip & Soft Studio Glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#04BB49] via-[#0ECD5A] to-amber-400 opacity-85" />
            <div className="absolute -top-8 -right-8 w-28 h-28 bg-[#04BB49]/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header Row: Clean Title without Truncation or Metric Tag */}
            <div className="flex items-center gap-2.5 pt-0.5 relative z-10">
              <span className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/40 flex items-center justify-center shrink-0">
                <PrivacyShield3D size={20} />
              </span>
              <div className="min-w-0">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white tracking-tight block leading-tight">
                  Society Maintenance &amp; SLA
                </span>
                <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 block leading-tight mt-0.5">
                  Live resolution status for Flat &amp; Community requests
                </span>
              </div>
            </div>

            {/* 2-Column KPI Bento Metrics */}
            <div className="grid grid-cols-2 gap-2.5 relative z-10">
              <div className="p-3 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 shadow-2xs flex items-center justify-center shrink-0">
                  <TicketSla3D size={22} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold font-mono text-slate-900 dark:text-white leading-none">
                      {activeCount}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block truncate mt-0.5">
                    Active Issues
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 shadow-2xs flex items-center justify-center shrink-0">
                  <PrivacyShield3D size={22} />
                </div>
                <div className="min-w-0">
                  <span className="text-xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 leading-none block">
                    {resolvedCount}
                  </span>
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block truncate mt-0.5">
                    Closed &amp; Fixed
                  </span>
                </div>
              </div>
            </div>

            {/* SLA Response Commitments Footer */}
            <div className="pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] relative z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 font-bold whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
                <span>Emergency: 2h Max</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span>Standard: 24h Max</span>
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. EXPRESS SERVICES MINI PROMO BANNER WITH 3D TOOLBOX
            ======================================================== */}
        <div className="px-4">
          <div
            onClick={onOpenExpressServices}
            className="p-3.5 rounded-3xl glass-card hover:border-amber-500/60 transition-all cursor-pointer flex items-center justify-between gap-3 press-scale shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-3">
              <ExpressToolbox3D size={48} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                    Need Private Flat Repairs?
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold font-mono">
                    15 MINS
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Pre-vetted society plumbers, electricians & carpenters with fixed rate card.
                </p>
              </div>
            </div>
            <ChevronRight size={16} className="text-slate-400 shrink-0" />
          </div>
        </div>

        {/* ========================================================
            4. SEGMENTED VISIBILITY TABS (Personal / Community / All)
               & PARAMETER FILTER CONTROLS (Created by Me + Status)
            ======================================================== */}
        <div className="px-4 flex flex-col gap-3">
          {/* Personal vs Community Tabs with counts */}
          <div className="p-1 rounded-2xl glass-pill grid grid-cols-3 gap-1">
            {[
              {
                id: 'personal' as const,
                label: `Personal (${personalTickets.length})`,
                Icon3D: VisibilityLock3D,
              },
              {
                id: 'common' as const,
                label: `Community (${communityTickets.length})`,
                Icon3D: VisibilityGlobe3D,
              },
              {
                id: 'all' as const,
                label: `All (${tickets.length})`,
                Icon3D: null,
              },
            ].map((tab) => {
              const isActive = scopeTab === tab.id;
              const TabIcon = tab.Icon3D;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScopeTab(tab.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all press-scale ${
                    isActive
                      ? 'bg-cobalt-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {TabIcon && <TabIcon size={14} />}
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative flex items-center h-[48px] rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900/90 hover:bg-slate-100/70 focus-within:bg-white dark:focus-within:bg-obsidian-900 focus-within:border-cobalt-600 dark:focus-within:border-cobalt-500 focus-within:ring-4 focus-within:ring-cobalt-500/15 shadow-2xs transition-all">
            <div className="w-8 h-8 rounded-xl bg-white dark:bg-obsidian-800 border border-slate-200/90 dark:border-obsidian-700 shadow-2xs flex items-center justify-center shrink-0 ml-2 mr-2.5 pointer-events-none">
              <SearchOrb3D size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticket ID, category, location, description..."
              className="w-full h-full pr-12 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-semibold outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Created by Me Toggle + Status Filter Row */}
          <div className="flex items-center justify-between gap-2">
            {scopeTab !== 'personal' ? (
              <button
                type="button"
                role="switch"
                aria-checked={createdByMeOnly}
                onClick={() => setCreatedByMeOnly((v) => !v)}
                className="flex items-center gap-2 py-1.5 px-2.5 rounded-xl glass-pill transition-colors press-scale"
              >
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  Created by Me
                </span>
                <span
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                    createdByMeOnly ? 'bg-cobalt-600 justify-end' : 'bg-slate-300 dark:bg-obsidian-700 justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1">
                <SlidersHorizontal size={12} />
                <span>{filteredTickets.length} complaints shown</span>
              </div>
            )}

            <div className="relative flex items-center">
              <select
                aria-label="Filter tickets by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-xl glass-pill text-[11px] font-bold text-slate-700 dark:text-slate-200 outline-none cursor-pointer border border-slate-200/80 dark:border-obsidian-750"
              >
                {STATUS_FILTER_OPTIONS.map((opt) => (
                  <option
                    key={opt.id}
                    value={opt.id}
                    className="bg-white dark:bg-obsidian-900 text-slate-900 dark:text-white"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={13}
                className="absolute right-2.5 pointer-events-none text-slate-500 dark:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* ========================================================
            5. TICKET CARDS STREAM (WITH FULL EXTRACTED PARAMETERS)
            ======================================================== */}
        <div className="px-4 flex flex-col gap-3">
          {filteredTickets.length > 0 ? (
            filteredTickets.map((ticket) => {
              const CategoryIcon3D = getTicketCategoryIcon(ticket.category);
              const statusMeta = TICKET_STATUS_META[ticket.status] ?? TICKET_STATUS_META.open;
              const isResolvedOrClosed =
                statusMeta.filterGroup === 'resolved' || statusMeta.filterGroup === 'auto_closed';

              return (
                <div
                  key={ticket.id}
                  onClick={() => onSelectTicket(ticket)}
                  className={`p-4 rounded-3xl glass-card hover:border-cobalt-500/60 transition-all cursor-pointer flex flex-col gap-2.5 press-scale shadow-sm ${
                    statusMeta.filterGroup === 'in_progress' ? 'ring-1 ring-emerald-500/25' : ''
                  }`}
                >
                  {/* Top Row: 3D Icon + Ticket ID + Urgent + Status Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 flex items-center justify-center shrink-0">
                        <CategoryIcon3D size={20} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-mono text-xs font-extrabold text-slate-900 dark:text-white">
                            Ticket ID: {ticket.id}
                          </span>
                          {ticket.priority === 'emergency' && (
                            <span
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-crimson-500/15 text-crimson-600 dark:text-crimson-400 text-[9px] font-extrabold uppercase tracking-wider"
                              title="Urgent Priority"
                            >
                              <UrgentSiren3D size={11} />
                              Urgent
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block leading-tight mt-0.5">
                          {ticket.categoryLabel}
                        </span>
                      </div>
                    </div>

                    <Badge variant={statusMeta.badgeVariant} size="sm">
                      {statusMeta.label}
                    </Badge>
                  </div>

                  {/* Timestamp & Date */}
                  <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
                    {ticket.createdAt}
                  </span>

                  {/* Description Summary */}
                  <p className="text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                    {ticket.description}
                  </p>

                  {/* Location & Assignee Row */}
                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                    <span className="text-slate-600 dark:text-slate-300 font-medium truncate">
                      Location : <strong className="font-bold text-slate-800 dark:text-white">{ticket.unitOrArea}</strong>
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 shrink-0 text-right">
                      Assignee:{' '}
                      <strong className="font-bold text-slate-800 dark:text-slate-200">
                        {ticket.assigneeName || ticket.technician?.name || 'NA'}
                      </strong>
                    </span>
                  </div>

                  {/* Live Technician Tracking Strip when Assigned & In Progress */}
                  {ticket.technician && statusMeta.filterGroup === 'in_progress' && (
                    <div className="p-2.5 rounded-2xl glass-card-subtle flex items-center justify-between text-xs mt-0.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-cobalt-600 text-white font-bold text-[10px] flex items-center justify-center">
                          {ticket.technician.avatar}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block text-[11px] leading-tight">
                            {ticket.technician.name}
                          </span>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Arriving in ~{ticket.technician.etaMinutes} mins
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {ticket.slaTimeStr && (
                          <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                            {ticket.slaTimeStr}
                          </span>
                        )}
                        <ChevronRight size={14} className="text-slate-400" />
                      </div>
                    </div>
                  )}

                  {/* Footer Meta: Responses Count & Created By */}
                  <div className="pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                      <CommentBubble3D size={15} />
                      <span>
                        {ticket.responsesCount} {ticket.responsesCount === 1 ? 'Response' : 'Responses'}
                      </span>
                    </span>

                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate">
                        Created By : <strong className="font-semibold text-slate-700 dark:text-slate-200">{ticket.createdBy.name}</strong>
                      </span>
                      {!isResolvedOrClosed && <ChevronRight size={13} className="text-slate-400 shrink-0" />}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 rounded-3xl glass-card text-center flex flex-col items-center gap-2">
              <CheckCircle2 size={32} className="text-emerald-500" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">No Matching Tickets</span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try clearing filters or log a new service complaint below.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================
          6. FLOATING PRIMARY ACTION (Log / Raise Ticket)
          ======================================================== */}
      <div className="sticky bottom-3 left-0 right-0 w-full px-4 z-30 pb-2 pt-3">
        <Button
          onClick={onRaiseTicket}
          icon={Plus}
          iconPosition="left"
          size="lg"
          className="shadow-xl shadow-cobalt-600/30"
        >
          Log / Raise Ticket
        </Button>
      </div>
    </div>
  );
};
