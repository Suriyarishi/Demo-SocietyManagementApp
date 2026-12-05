import {
  expandQueryTokens,
  findHighlightRanges,
  scoreRecordMatch,
  suggestSpellingAlternatives,
} from './searchSynonyms';
import {
  SEARCH_SCOPE_TABS,
  type GroupedSearchBucket,
  type RankedSearchResult,
  type SearchScope,
  type SearchableRecord,
  type SmartQuickAction,
} from './searchTypes';

const RECENT_SEARCHES_KEY = 'huntlockdoor_recent_searches_v1';
const DEFAULT_RECENT_SEARCHES = ['AC service', 'Swiggy PIN', 'Nov bill', 'Water tank'];
const MAX_RECENT_SEARCHES = 4;

export function loadRecentSearches(): string[] {
  if (typeof window === 'undefined') return DEFAULT_RECENT_SEARCHES;
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return DEFAULT_RECENT_SEARCHES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        .slice(0, MAX_RECENT_SEARCHES);
    }
  } catch {
    // Fallback cleanly when storage is unavailable
  }
  return DEFAULT_RECENT_SEARCHES;
}

export function saveRecentSearch(query: string): string[] {
  const clean = query.trim();
  if (!clean) return loadRecentSearches();
  const prev = loadRecentSearches();
  const next = [
    clean,
    ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase()),
  ].slice(0, MAX_RECENT_SEARCHES);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors cleanly
    }
  }
  return next;
}

export function removeRecentSearch(query: string): string[] {
  const next = loadRecentSearches().filter(
    (item) => item.toLowerCase() !== query.trim().toLowerCase()
  );
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}

export function clearAllRecentSearches(): string[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify([]));
    } catch {
      // Ignore quota errors
    }
  }
  return [];
}

export interface SearchExecutionResult {
  scopeCounts: Record<SearchScope, number>;
  bestMatch: RankedSearchResult | null;
  groupedBuckets: GroupedSearchBucket[];
  scopedResults: RankedSearchResult[];
  totalCount: number;
  spellingSuggestions: string[];
}

const SCOPE_ORDER: Exclude<SearchScope, 'All'>[] = SEARCH_SCOPE_TABS.filter(
  (t): t is { id: Exclude<SearchScope, 'All'>; label: string; iconKey: typeof t.iconKey } =>
    t.id !== 'All'
).map((t) => t.id);

export function executeUniversalSearch(
  records: SearchableRecord[],
  rawQuery: string,
  selectedScope: SearchScope
): SearchExecutionResult {
  const trimmed = rawQuery.trim();
  const { primaryTokens, expandedTokens } = expandQueryTokens(trimmed);
  const highlightTokens = Array.from(new Set([...primaryTokens, ...expandedTokens]));

  const scoredAll: RankedSearchResult[] = [];
  records.forEach((record) => {
    if (!trimmed) {
      scoredAll.push({
        record,
        score: record.priorityWeight ?? 10,
        matchRanges: [],
      });
      return;
    }

    const score = scoreRecordMatch(record, trimmed);
    if (score > 0) {
      scoredAll.push({
        record,
        score,
        matchRanges: findHighlightRanges(record.title, highlightTokens),
      });
    }
  });

  scoredAll.sort((a, b) => b.score - a.score);

  const scopeCounts: Record<SearchScope, number> = {
    All: scoredAll.length,
    Services: 0,
    'Gate & Staff': 0,
    Tickets: 0,
    Bills: 0,
    Society: 0,
    Marketplace: 0,
    Household: 0,
    Emergency: 0,
  };

  scoredAll.forEach((item) => {
    scopeCounts[item.record.scope] += 1;
  });

  const bestMatch =
    trimmed.length >= 2 &&
    selectedScope === 'All' &&
    scoredAll.length > 0 &&
    scoredAll[0].score >= 82
      ? scoredAll[0]
      : null;

  const groupedBuckets: GroupedSearchBucket[] = [];
  if (selectedScope === 'All') {
    const excludeId = bestMatch?.record.id;
    SCOPE_ORDER.forEach((scope) => {
      const matches = scoredAll.filter(
        (item) => item.record.scope === scope && item.record.id !== excludeId
      );
      if (matches.length > 0) {
        groupedBuckets.push({
          scope,
          label:
            SEARCH_SCOPE_TABS.find((t) => t.id === scope)?.label || matches[0].record.groupLabel,
          totalCount: matches.length,
          // Miller's Law: cap group previews at 3 items in All view
          items: matches.slice(0, 3),
        });
      }
    });
  }

  const scopedResults =
    selectedScope === 'All'
      ? scoredAll
      : scoredAll.filter((item) => item.record.scope === selectedScope);

  const spellingSuggestions =
    trimmed.length >= 3 && scoredAll.length === 0
      ? suggestSpellingAlternatives(trimmed, records)
      : [];

  return {
    scopeCounts,
    bestMatch,
    groupedBuckets,
    scopedResults,
    totalCount: scopedResults.length,
    spellingSuggestions,
  };
}

export function buildSmartQuickActions(params: {
  openTicketCount: number;
  expectedVisitorCount: number;
  activeUnitLabel: string;
}): SmartQuickAction[] {
  const { openTicketCount, expectedVisitorCount, activeUnitLabel } = params;
  return [
    {
      id: 'qa_pay_dues',
      title: 'Pay Nov Maintenance',
      subtitle: `${activeUnitLabel} • Due ₹4,250`,
      badge: '1-Tap Pay',
      iconKey: 'bill',
      tone: 'amber',
      navigation: { type: 'payment', amount: 4250, screenId: 'SCR_PAY_01' },
    },
    {
      id: 'qa_gate_pins',
      title: 'Gate & Delivery PINs',
      subtitle:
        expectedVisitorCount > 0
          ? `${expectedVisitorCount} active gate pass`
          : 'Pre-approve guest or parcel',
      badge: expectedVisitorCount > 0 ? 'Live' : 'Gate',
      iconKey: 'visitor',
      tone: 'emerald',
      navigation: { type: 'screen', screenId: 'SCR_GATE_01' },
    },
    {
      id: 'qa_express_srv',
      title: '15m Home Experts',
      subtitle: 'AC, Plumber, Electrician & Cleaning',
      badge: 'Starts ₹48',
      iconKey: 'services',
      tone: 'emerald',
      navigation: { type: 'screen', screenId: 'SCR_TICK_04' },
    },
    {
      id: 'qa_help_sos',
      title: openTicketCount > 0 ? `Active Tickets (${openTicketCount})` : '24/7 Guard & SOS',
      subtitle:
        openTicketCount > 0
          ? 'Track SLA & technician ETA'
          : 'Main Gate Ext. 101 & Helplines',
      badge: openTicketCount > 0 ? 'SLA Live' : '24/7',
      iconKey: openTicketCount > 0 ? 'ticket' : 'emergency',
      tone: openTicketCount > 0 ? 'neutral' : 'crimson',
      navigation:
        openTicketCount > 0
          ? { type: 'screen', screenId: 'SCR_TICK_01' }
          : { type: 'screen', screenId: 'SCR_SOS_01' },
    },
  ];
}
