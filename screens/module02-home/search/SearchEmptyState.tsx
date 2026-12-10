import React from 'react';
import { ArrowRight, RotateCcw, Ticket, Wrench } from 'lucide-react';
import { SearchStudioIllustration } from './SearchModule3DGraphics';

interface SearchEmptyStateProps {
  query: string;
  activeScopeLabel: string;
  isScopedFilterActive: boolean;
  spellingSuggestions: string[];
  onApplySuggestion: (suggestion: string) => void;
  onResetScopeToAll: () => void;
  onRaiseTicket: () => void;
  onBrowseHomeServices: () => void;
}

export const SearchEmptyState: React.FC<SearchEmptyStateProps> = ({
  query,
  activeScopeLabel,
  isScopedFilterActive,
  spellingSuggestions,
  onApplySuggestion,
  onResetScopeToAll,
  onRaiseTicket,
  onBrowseHomeServices,
}) => {
  return (
    <div className="p-6 rounded-3xl bg-[#FEFEFE] dark:bg-[#0B0F19] border border-[#BDEBD9] dark:border-white/10 shadow-2xs text-center flex flex-col items-center gap-4 animate-in fade-in duration-200">
      <SearchStudioIllustration
        variant="empty"
        className="w-24 h-24 rounded-3xl border border-slate-200/70 dark:border-white/15 shadow-xs"
      />

      <div className="flex flex-col gap-1 max-w-[270px]">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
          No match for &ldquo;{query.trim()}&rdquo;
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          {isScopedFilterActive
            ? `Nothing found under ${activeScopeLabel}. Try searching across all 11 modules.`
            : 'Try searching a symptom (like "tap leak" or "AC"), flat PIN, bill period, or contact name.'}
        </p>
      </div>

      {isScopedFilterActive && (
        <button
          type="button"
          onClick={onResetScopeToAll}
          className="h-10 px-4 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-xs font-extrabold flex items-center gap-1.5 press-scale cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>Search in All Modules</span>
        </button>
      )}

      {spellingSuggestions.length > 0 && (
        <div className="flex flex-col items-center gap-1.5 w-full">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Did you mean
          </span>
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {spellingSuggestions.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => onApplySuggestion(sug)}
                className="h-8 px-3 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 text-xs font-bold press-scale cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Zero Dead-End Fallbacks */}
      <div className="w-full pt-2 border-t border-slate-100 dark:border-white/10 flex flex-col gap-2">
        <button
          type="button"
          onClick={onRaiseTicket}
          className="w-full h-11 px-4 rounded-2xl bg-slate-50 hover:bg-[#E8FBF0]/70 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/50 border border-slate-200/80 dark:border-white/10 text-xs font-extrabold text-slate-800 dark:text-white flex items-center justify-between press-scale cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Ticket size={15} className="text-[#04BB49]" />
            <span>Raise Helpdesk Ticket</span>
          </span>
          <ArrowRight size={14} className="text-slate-400" />
        </button>

        <button
          type="button"
          onClick={onBrowseHomeServices}
          className="w-full h-11 px-4 rounded-2xl bg-slate-50 hover:bg-[#E8FBF0]/70 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/50 border border-slate-200/80 dark:border-white/10 text-xs font-extrabold text-slate-800 dark:text-white flex items-center justify-between press-scale cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Wrench size={15} className="text-[#04BB49]" />
            <span>Browse All 15 Home Services</span>
          </span>
          <ArrowRight size={14} className="text-slate-400" />
        </button>
      </div>
    </div>
  );
};
