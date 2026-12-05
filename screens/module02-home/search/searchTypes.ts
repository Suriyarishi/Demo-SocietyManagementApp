import type { SearchDomainIconKey } from './SearchModule3DGraphics';

export type SearchScope =
  | 'All'
  | 'Services'
  | 'Gate & Staff'
  | 'Tickets'
  | 'Bills'
  | 'Society'
  | 'Marketplace'
  | 'Household'
  | 'Emergency';

export const SEARCH_SCOPE_TABS: {
  id: SearchScope;
  label: string;
  iconKey: SearchDomainIconKey;
}[] = [
  { id: 'All', label: 'All', iconKey: 'search' },
  { id: 'Services', label: 'Services', iconKey: 'services' },
  { id: 'Gate & Staff', label: 'Gate & Staff', iconKey: 'visitor' },
  { id: 'Bills', label: 'Bills & Meters', iconKey: 'bill' },
  { id: 'Tickets', label: 'Helpdesk', iconKey: 'ticket' },
  { id: 'Society', label: 'Society', iconKey: 'notice' },
  { id: 'Marketplace', label: 'Marketplace', iconKey: 'marketplace' },
  { id: 'Household', label: 'Home & Locks', iconKey: 'lock' },
  { id: 'Emergency', label: 'Emergency', iconKey: 'emergency' },
];

export type SearchNavigationAction =
  | { type: 'screen'; screenId: string; toast?: string }
  | { type: 'service_category'; categoryId: string; title: string; subcategoryId?: string }
  | { type: 'ticket'; ticketId: string }
  | { type: 'create_ticket'; prefillDescription: string }
  | { type: 'visitor'; visitorId: string }
  | { type: 'staff'; staffId: string; staffCategory?: 'domestic' | 'directory' }
  | { type: 'marketplace_item'; itemId: string }
  | { type: 'payment'; amount: number; screenId?: string }
  | { type: 'sos'; protocol: 'medical' | 'fire' | 'lift' | 'intruder' | 'animal' }
  | { type: 'flat_switcher' };

export interface SearchableRecord {
  id: string;
  scope: Exclude<SearchScope, 'All'>;
  groupLabel: string;
  title: string;
  subtitle: string;
  keywords: string[];
  badgeText: string;
  badgeTone: 'emerald' | 'amber' | 'crimson' | 'neutral';
  actionLabel: string;
  priceText?: string;
  iconKey: SearchDomainIconKey;
  imageUrl?: string;
  priorityWeight?: number;
  navigation: SearchNavigationAction;
}

export interface MatchRange {
  start: number;
  end: number;
}

export interface RankedSearchResult {
  record: SearchableRecord;
  score: number;
  matchRanges: MatchRange[];
}

export interface GroupedSearchBucket {
  scope: Exclude<SearchScope, 'All'>;
  label: string;
  totalCount: number;
  items: RankedSearchResult[];
}

export interface SmartQuickAction {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  iconKey: SearchDomainIconKey;
  tone: 'emerald' | 'amber' | 'crimson' | 'neutral';
  navigation: SearchNavigationAction;
}

export interface VoicePromptPreset {
  id: string;
  spokenText: string;
  query: string;
  intentLabel: string;
}
