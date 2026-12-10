import React, { useDeferredValue, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, Mic, Sparkles, X } from 'lucide-react';
import { useOptionalHomeServices } from '../module06-tickets/home-services/HomeServicesContext';
import type { ServiceBookingRecord } from '../module06-tickets/home-services/homeServicesData';
import type { MaintenanceTicket } from '../module06-tickets/ticketData';
import type { MarketplaceItem } from '../module09-marketplace/MarketplaceHubScreen';
import type { FlatEntity } from './MultiFlatSelectorSheet';
import { PhoneBottomSheet } from '../module06-tickets/home-services/PhoneBottomSheet';
import { SearchEmptyState } from './search/SearchEmptyState';
import { SearchEntityIcon3D } from './search/SearchModule3DGraphics';
import { SearchPreLaunchpad } from './search/SearchPreLaunchpad';
import { SearchResultCard } from './search/SearchResultCard';
import {
  buildSmartQuickActions,
  clearAllRecentSearches,
  executeUniversalSearch,
  loadRecentSearches,
  removeRecentSearch,
  saveRecentSearch,
} from './search/searchEngine';
import { buildUnifiedSearchRegistry } from './search/searchRegistry';
import { VOICE_PROMPT_PRESETS } from './search/searchSynonyms';
import {
  SEARCH_SCOPE_TABS,
  type RankedSearchResult,
  type SearchNavigationAction,
  type SearchScope,
} from './search/searchTypes';

export interface LegacySearchResultItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
}

interface GlobalSearchScreenProps {
  onBack: () => void;
  initialScope?: SearchScope;
  activeFlat?: FlatEntity;
  tickets?: MaintenanceTicket[];
  marketplaceItems?: MarketplaceItem[];
  serviceBookings?: ServiceBookingRecord[];
  onNavigateAction?: (action: SearchNavigationAction, title: string) => void;
  onSelectResult?: (item: LegacySearchResultItem) => void;
}

export const GlobalSearchScreen: React.FC<GlobalSearchScreenProps> = ({
  onBack,
  initialScope = 'All',
  activeFlat,
  tickets,
  marketplaceItems,
  serviceBookings,
  onNavigateAction,
  onSelectResult,
}) => {
  const homeServicesCtx = useOptionalHomeServices();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState<string>('');
  const deferredQuery = useDeferredValue(query);
  const [selectedScope, setSelectedScope] = useState<SearchScope>(initialScope);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());
  const [showVoiceSheet, setShowVoiceSheet] = useState<boolean>(false);

  const effectiveBookings = useMemo<ServiceBookingRecord[] | undefined>(() => {
    if (serviceBookings) return serviceBookings;
    if (!homeServicesCtx?.bookings) return undefined;
    return homeServicesCtx.bookings.map((b) => ({
      id: b.booking_reference || b.booking_id,
      title: b.service_name,
      dateStr: b.preferred_date,
      slotStr: b.preferred_slot_label,
      amount: b.payable_amount,
      status: b.booking_status === 'COMPLETED' ? 'Completed' : 'Scheduled',
      itemsCount: 1,
    }));
  }, [serviceBookings, homeServicesCtx?.bookings]);

  const unifiedRecords = useMemo(
    () =>
      buildUnifiedSearchRegistry({
        activeFlat,
        tickets,
        marketplaceItems,
        serviceBookings: effectiveBookings,
        serviceCategories: homeServicesCtx?.activeSocietyCategories,
        serviceSubcategories: homeServicesCtx?.subcategories,
        serviceCatalog: homeServicesCtx?.services,
      }),
    [
      activeFlat,
      tickets,
      marketplaceItems,
      effectiveBookings,
      homeServicesCtx?.activeSocietyCategories,
      homeServicesCtx?.subcategories,
      homeServicesCtx?.services,
    ]
  );

  const searchOutput = useMemo(
    () => executeUniversalSearch(unifiedRecords, deferredQuery, selectedScope),
    [unifiedRecords, deferredQuery, selectedScope]
  );

  const quickActions = useMemo(() => {
    const openTickets = (tickets ?? []).filter(
      (t) => t.status !== 'resolved' && t.status !== 'auto_closed'
    ).length;
    return buildSmartQuickActions({
      openTicketCount: openTickets,
      expectedVisitorCount: 2,
      activeUnitLabel: activeFlat?.unit || 'Tower 2 - Flat 1204',
    });
  }, [tickets, activeFlat]);

  const handleDispatchNavigation = (action: SearchNavigationAction, title: string, queryUsed?: string) => {
    if (queryUsed && queryUsed.trim().length >= 2) {
      setRecentSearches(saveRecentSearch(queryUsed));
    }
    if (onNavigateAction) {
      onNavigateAction(action, title);
      return;
    }
    if (onSelectResult) {
      onSelectResult({
        id: title,
        category: action.type,
        title,
        subtitle: '',
      });
    }
  };

  const handlePickResult = (result: RankedSearchResult) => {
    handleDispatchNavigation(result.record.navigation, result.record.title, query || result.record.title);
  };

  const handleApplyQueryChip = (nextQuery: string) => {
    setQuery(nextQuery);
    setSelectedScope('All');
    setRecentSearches(saveRecentSearch(nextQuery));
  };

  const handleClearInput = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  const isBrowseMode = query.trim().length === 0 && selectedScope === 'All';

  const visibleScopeTabs = useMemo(() => {
    if (!query.trim()) return SEARCH_SCOPE_TABS;
    return SEARCH_SCOPE_TABS.filter(
      (tab) => tab.id === 'All' || tab.id === selectedScope || searchOutput.scopeCounts[tab.id] > 0
    );
  }, [query, selectedScope, searchOutput.scopeCounts]);

  const unitLabel = activeFlat?.unit || 'Tower 2 - Flat 1204';
  const societyName = activeFlat?.societyName || 'Prestige Lakeside Habitat';

  return (
    <div className="w-full min-h-full flex flex-col bg-[#E0FFE9] dark:bg-[#070A11] text-left pb-28 animate-in fade-in duration-200">
      {/* Sticky Minimal Liquid-Glass Search Header (Lockdoor-Navbar Top #E0FFE9) */}
      <header className="sticky top-0 z-30 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 px-3.5 pt-3 pb-2.5 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0 cursor-pointer"
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.3} />
          </button>

          {/* 48px Thumb-Friendly Omni-Search Input */}
          <div className="relative flex-1 h-12 rounded-2xl border border-slate-300/80 dark:border-white/15 bg-white dark:bg-[#0B0F19] focus-within:border-[#04BB49] dark:focus-within:border-[#0ECD5A] focus-within:ring-4 focus-within:ring-[#04BB49]/15 shadow-2xs flex items-center transition-all">
            <div className="w-8 h-8 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center ml-2 mr-2 shrink-0 pointer-events-none">
              <SearchEntityIcon3D iconKey="search" size={17} />
            </div>

            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, bills, PINs, staff..."
              className="w-full h-full pr-2 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 text-[13.5px] font-semibold outline-none"
              autoFocus
            />

            {query ? (
              <button
                type="button"
                onClick={handleClearInput}
                className="w-8 h-8 mr-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-600 dark:text-slate-200 flex items-center justify-center press-scale shrink-0 cursor-pointer"
                aria-label="Clear search text"
              >
                <X size={14} strokeWidth={2.4} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowVoiceSheet(true)}
                className="w-8 h-8 mr-1.5 rounded-xl bg-slate-100 hover:bg-[#E8FBF0] dark:bg-white/10 dark:hover:bg-[#0A2E18] text-slate-600 hover:text-[#038334] dark:text-slate-300 dark:hover:text-[#0ECD5A] flex items-center justify-center press-scale shrink-0 cursor-pointer"
                aria-label="Voice search presets"
              >
                <Mic size={15} strokeWidth={2.2} />
              </button>
            )}
          </div>
        </div>

        {/* Sticky Horizontal Scope Chips (Hick's Law Progressive Filtering) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {visibleScopeTabs.map((tab) => {
            const isSelected = selectedScope === tab.id;
            const count = searchOutput.scopeCounts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedScope(tab.id)}
                className={`h-9 px-3 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all press-scale shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#04BB49] text-white shadow-xs'
                    : 'bg-[#FEFEFE] dark:bg-[#0B0F19] text-[#5B5B5B] dark:text-slate-300 border border-[#BDEBD9] dark:border-white/10 hover:border-[#04BB49]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id !== 'All' && (
                  <span
                    className={`text-[10px] font-mono font-extrabold px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Stream */}
      <main className="px-4 pt-4 flex flex-col gap-5">
        {isBrowseMode ? (
          <SearchPreLaunchpad
            unitLabel={unitLabel}
            societyName={societyName}
            recentSearches={recentSearches}
            quickActions={quickActions}
            onPickQuery={handleApplyQueryChip}
            onRemoveRecent={(q) => setRecentSearches(removeRecentSearch(q))}
            onClearRecent={() => setRecentSearches(clearAllRecentSearches())}
            onSelectQuickAction={(nav) => handleDispatchNavigation(nav, 'Quick Jump')}
            onSelectScope={(scope) => setSelectedScope(scope)}
            onOpenVoiceSheet={() => setShowVoiceSheet(true)}
          />
        ) : searchOutput.totalCount === 0 ? (
          <SearchEmptyState
            query={query}
            activeScopeLabel={selectedScope}
            isScopedFilterActive={selectedScope !== 'All'}
            spellingSuggestions={searchOutput.spellingSuggestions}
            onApplySuggestion={handleApplyQueryChip}
            onResetScopeToAll={() => setSelectedScope('All')}
            onRaiseTicket={() =>
              handleDispatchNavigation(
                {
                  type: 'create_ticket',
                  prefillDescription: query.trim()
                    ? `Resident request: ${query.trim()}`
                    : 'General flat inspection request',
                },
                'Raise Helpdesk Ticket'
              )
            }
            onBrowseHomeServices={() =>
              handleDispatchNavigation(
                { type: 'screen', screenId: 'SCR_TICK_04' },
                'Home Services'
              )
            }
          />
        ) : selectedScope === 'All' ? (
          <div className="flex flex-col gap-5">
            {/* Best Match Spotlight Card */}
            {searchOutput.bestMatch && (
              <section className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 px-0.5">
                  <Sparkles size={12} className="text-[#04BB49] dark:text-[#0ECD5A]" />
                  <span className="text-[11px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider">
                    Best Match
                  </span>
                </div>
                <SearchResultCard
                  result={searchOutput.bestMatch}
                  isTopMatch
                  onSelect={handlePickResult}
                />
              </section>
            )}

            {/* Chunked Category Groups (Miller's Law: <= 3 cards per bucket) */}
            {searchOutput.groupedBuckets.map((bucket) => (
              <section key={bucket.scope} className="flex flex-col gap-2">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {bucket.label} · {bucket.totalCount}
                  </span>
                  {bucket.totalCount > bucket.items.length && (
                    <button
                      type="button"
                      onClick={() => setSelectedScope(bucket.scope)}
                      className="text-xs font-extrabold text-[#038334] dark:text-[#0ECD5A] flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>See all ({bucket.totalCount})</span>
                      <ChevronRight size={13} />
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  {bucket.items.map((item) => (
                    <SearchResultCard
                      key={item.record.id}
                      result={item}
                      onSelect={handlePickResult}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Scoped Module Full List */
          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {SEARCH_SCOPE_TABS.find((t) => t.id === selectedScope)?.label} ({searchOutput.totalCount})
              </span>
              <button
                type="button"
                onClick={() => setSelectedScope('All')}
                className="text-xs font-bold text-[#038334] dark:text-[#0ECD5A] cursor-pointer"
              >
                All Modules
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {searchOutput.scopedResults.map((item) => (
                <SearchResultCard
                  key={item.record.id}
                  result={item}
                  onSelect={handlePickResult}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Voice Search Intent Bottom Sheet */}
      {showVoiceSheet && (
        <PhoneBottomSheet onClose={() => setShowVoiceSheet(false)}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center shrink-0">
                <SearchEntityIcon3D iconKey="voice" size={22} />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Try Spoken Shortcuts
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tap a natural symptom or command to search all modules
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowVoiceSheet(false)}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 flex items-center justify-center press-scale cursor-pointer"
              aria-label="Close voice presets"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {VOICE_PROMPT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setShowVoiceSheet(false);
                  handleApplyQueryChip(preset.query);
                }}
                className="p-3.5 rounded-2xl bg-slate-50 hover:bg-[#E8FBF0]/70 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/50 border border-slate-200/80 dark:border-white/10 text-left flex items-center justify-between gap-3 press-scale cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                    {preset.spokenText}
                  </span>
                  <span className="text-[11px] font-medium text-[#038334] dark:text-[#0ECD5A] block mt-0.5">
                    Matches → {preset.intentLabel}
                  </span>
                </div>
                <ChevronRight size={15} className="text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </PhoneBottomSheet>
      )}
    </div>
  );
};
