import React from 'react';
import { Clock, Mic, Sparkles, X } from 'lucide-react';
import {
  SearchEntityIcon3D,
  SearchStudioIllustration,
} from './SearchModule3DGraphics';
import {
  SEARCH_SCOPE_TABS,
  type SearchNavigationAction,
  type SearchScope,
  type SmartQuickAction,
} from './searchTypes';

interface SearchPreLaunchpadProps {
  unitLabel: string;
  societyName: string;
  recentSearches: string[];
  quickActions: SmartQuickAction[];
  onPickQuery: (query: string) => void;
  onRemoveRecent: (query: string) => void;
  onClearRecent: () => void;
  onSelectQuickAction: (action: SearchNavigationAction) => void;
  onSelectScope: (scope: SearchScope) => void;
  onOpenVoiceSheet: () => void;
}

const BROWSE_MODULES: {
  scope: Exclude<SearchScope, 'All'>;
  label: string;
  iconKey: (typeof SEARCH_SCOPE_TABS)[number]['iconKey'];
}[] = [
  { scope: 'Services', label: '15 Services', iconKey: 'services' },
  { scope: 'Gate & Staff', label: 'Gate & Help', iconKey: 'visitor' },
  { scope: 'Bills', label: 'Bills & EB', iconKey: 'bill' },
  { scope: 'Tickets', label: 'Helpdesk', iconKey: 'ticket' },
  { scope: 'Society', label: 'Notices & Pool', iconKey: 'notice' },
  { scope: 'Marketplace', label: 'Market', iconKey: 'marketplace' },
  { scope: 'Household', label: 'Locks & Cars', iconKey: 'lock' },
  { scope: 'Emergency', label: 'SOS & Guard', iconKey: 'emergency' },
];

export const SearchPreLaunchpad: React.FC<SearchPreLaunchpadProps> = ({
  unitLabel,
  societyName,
  recentSearches,
  quickActions,
  onPickQuery,
  onRemoveRecent,
  onClearRecent,
  onSelectQuickAction,
  onSelectScope,
  onOpenVoiceSheet,
}) => {
  const shortSociety = societyName.split(' ').slice(0, 2).join(' ');

  return (
    <div className="flex flex-col gap-5 animate-in fade-in duration-200">
      {/* 1. Concierge Search Graphic Strip (LockDoor-card2 #F0FCF5 + #BDEBD9) */}
      <div className="p-3.5 rounded-3xl bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 shadow-2xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <SearchStudioIllustration
            variant="concierge"
            className="w-12 h-12 rounded-2xl border border-slate-200/70 dark:border-white/15 shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#04BB49] dark:text-[#0ECD5A] shrink-0" />
              <span className="text-[10px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider truncate">
                All 11 Modules Synced
              </span>
            </div>
            <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
              Search passes, bills, tickets, staff &amp; 15 home services
            </p>
            <p className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 truncate">
              {unitLabel} • {shortSociety}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenVoiceSheet}
          className="h-10 px-3 rounded-xl bg-[#E8FBF0] hover:bg-[#D0F7E0] dark:bg-[#0A2E18] dark:hover:bg-[#0A2E18]/80 border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] text-[11px] font-extrabold flex items-center gap-1.5 press-scale shrink-0 cursor-pointer"
          aria-label="Try voice intent suggestions"
        >
          <Mic size={14} strokeWidth={2.3} />
          <span>Voice</span>
        </button>
      </div>

      {/* 2. Recent Searches (Miller's Law: capped at 4 chips) */}
      {recentSearches.length > 0 && (
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock size={12} />
              <span>Recent</span>
            </span>
            <button
              type="button"
              onClick={onClearRecent}
              className="text-[11px] font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 px-1.5 py-0.5 rounded-md transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {recentSearches.map((item) => (
              <div
                key={item}
                className="inline-flex items-center rounded-full bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 shadow-2xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onPickQuery(item)}
                  className="h-9 pl-3 pr-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#038334] dark:hover:text-[#0ECD5A] transition-colors cursor-pointer"
                >
                  {item}
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveRecent(item)}
                  className="w-7 h-9 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                  aria-label={`Remove ${item} from recent searches`}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Smart Contextual Shortcuts (2x2 Clean Bento — Fitts's & Miller's Law) */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="text-xs font-extrabold text-slate-900 dark:text-white tracking-tight">
            Quick Jump
          </h3>
          <span className="text-[10.5px] font-medium text-slate-400">1-tap actions</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {quickActions.map((qa) => (
            <button
              key={qa.id}
              type="button"
              onClick={() => onSelectQuickAction(qa.navigation)}
              className="p-3 rounded-2xl bg-[#F0FCF5] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 hover:border-[#04BB49] text-left flex flex-col gap-2 press-scale shadow-2xs cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-white/[0.05] border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0">
                  <SearchEntityIcon3D iconKey={qa.iconKey} size={20} />
                </div>
                {qa.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wide ${
                      qa.tone === 'amber'
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        : qa.tone === 'crimson'
                        ? 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                        : 'bg-[#E8FBF0] text-[#038334] dark:bg-[#0A2E18] dark:text-[#0ECD5A]'
                    }`}
                  >
                    {qa.badge}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <span className="text-[12.5px] font-extrabold text-slate-900 dark:text-white leading-tight block truncate">
                  {qa.title}
                </span>
                <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 block truncate mt-0.5">
                  {qa.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Browse All Modules (Clean Horizontal Rail — zero dead ends) */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="text-xs font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore by Module
          </h3>
          <span className="text-[10.5px] font-medium text-slate-400">Synced live</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {BROWSE_MODULES.map((mod) => (
            <button
              key={mod.scope}
              type="button"
              onClick={() => onSelectScope(mod.scope)}
              className="p-2.5 rounded-2xl bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 hover:border-[#04BB49] flex flex-col items-center justify-center gap-1.5 text-center press-scale shadow-2xs cursor-pointer min-h-[76px]"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-white/[0.05] flex items-center justify-center">
                <SearchEntityIcon3D iconKey={mod.iconKey} size={22} />
              </div>
              <span className="text-[10.5px] font-bold text-slate-700 dark:text-slate-200 leading-tight truncate w-full">
                {mod.label}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
