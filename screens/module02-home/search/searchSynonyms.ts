import type { MatchRange, SearchableRecord, VoicePromptPreset } from './searchTypes';

/**
 * Symptom, bilingual Indian-English, and society-term expansion map
 * (Inspired by Urban Company symptom search + Spotlight app aliases).
 */
export const SEARCH_SYNONYM_MAP: Record<string, string[]> = {
  ac: ['air conditioner', 'cooling', 'split ac', 'window ac', 'gas refill', 'hvac', 'foam'],
  cooler: ['ac', 'air conditioner', 'cooling'],
  geyser: ['water heater', 'hot water', 'mcb', 'heating', 'plumber', 'electrical', 'appliance'],
  heater: ['geyser', 'water heater', 'appliance'],
  leak: ['leakage', 'tap', 'pipe', 'sink', 'flush', 'plumbing', 'valve', 'water'],
  water: ['plumbing', 'tank', 'purifier', 'ro', 'leak', 'bill', 'drinking'],
  bijli: ['electricity', 'eb', 'meter', 'power', 'bescom', 'electrical', 'mcb'],
  power: ['electricity', 'eb', 'meter', 'dg', 'bescom', 'electrical', 'inverter'],
  electricity: ['eb', 'meter', 'bescom', 'power', 'bill', 'recharge', 'electrical'],
  light: ['bulb', 'tube', 'switch', 'electrical', 'chandelier', 'fan'],
  fan: ['ceiling fan', 'regulator', 'capacitor', 'electrical'],
  maid: ['cook', 'cleaner', 'daily help', 'lakshmi', 'kumkum', 'shashi', 'domestic'],
  cook: ['maid', 'lakshmi', 'vikram', 'sunil', 'chef', 'daily help'],
  bai: ['maid', 'cleaner', 'daily help'],
  driver: ['ramesh', 'car', 'chauffeur', 'vehicle', 'rfid'],
  clean: ['cleaning', 'deep clean', 'bathroom', 'kitchen', 'sofa', 'carpet', 'maid'],
  sofa: ['carpet', 'mattress', 'upholstery', 'shampoo'],
  cockroach: ['pest', 'gel', 'termite', 'mosquito', 'ant', 'bugs'],
  pest: ['cockroach', 'termite', 'bed bug', 'mosquito', 'rodent'],
  paint: ['painting', 'whitewash', 'wall', 'putty', 'damp', 'waterproofing'],
  shift: ['packers', 'movers', 'relocation', 'shifting', 'truck'],
  movers: ['packers', 'shifting', 'relocation'],
  rent: ['agreement', 'legal', 'police verification', 'lease', 'e-stamp'],
  bill: ['maintenance', 'dues', 'invoice', 'payment', 'receipt', 'ledger', 'eb'],
  dues: ['maintenance', 'bill', 'payment', '4250'],
  pay: ['bill', 'maintenance', 'recharge', 'checkout', 'upi'],
  swiggy: ['delivery', 'food', 'zomato', 'gate', 'pin', 'courier'],
  zomato: ['delivery', 'food', 'swiggy', 'gate'],
  amazon: ['delivery', 'courier', 'flipkart', 'parcel', 'gate'],
  cab: ['uber', 'ola', 'taxi', 'gate', 'overstay'],
  pool: ['swimming', 'clubhouse', 'amenities', 'aquatics'],
  gym: ['fitness', 'amenities', 'clubhouse', 'yoga'],
  guard: ['security', 'kiosk', 'gate', 'intercom', 'sos', 'emergency'],
  hospital: ['medical', 'ambulance', 'icu', 'manipal', 'emergency'],
  fire: ['emergency', '101', 'sos', 'alarm'],
  lift: ['elevator', 'rescue', '999', 'emergency'],
  car: ['vehicle', 'rfid', 'fastag', 'parking', 'nexon', 'driver'],
  bike: ['vehicle', 'ather', '2w', 'parking'],
  lock: ['door lock', 'smart lock', 'pin', 'deadbolt', 'carpentry'],
  diwali: ['festival', 'lighting', 'decor', 'deep clean'],
  sell: ['marketplace', 'buy', 'classified', 'furniture', 'cycle'],
  electrition: ['electrician', 'electrical'],
  plumer: ['plumber', 'plumbing'],
  carpentar: ['carpenter', 'carpentry'],
};

export const VOICE_PROMPT_PRESETS: VoicePromptPreset[] = [
  {
    id: 'vp_ac',
    spokenText: '"AC not cooling properly"',
    query: 'AC service',
    intentLabel: 'AC Repair & Jet Clean',
  },
  {
    id: 'vp_bill',
    spokenText: '"Pay my November maintenance bill"',
    query: 'Nov maintenance',
    intentLabel: 'Payments & Ledger',
  },
  {
    id: 'vp_delivery',
    spokenText: '"Check Swiggy delivery gate PIN"',
    query: 'Swiggy',
    intentLabel: 'Gate Pass & Deliveries',
  },
  {
    id: 'vp_plumber',
    spokenText: '"Bathroom tap leaking water"',
    query: 'tap leak',
    intentLabel: 'Plumbing & Helpdesk',
  },
  {
    id: 'vp_guard',
    spokenText: '"Call Gate 1 security guard"',
    query: 'Security Kiosk',
    intentLabel: 'Emergency & Intercom',
  },
];

function boundedLevenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[] = new Array(cols);
  for (let j = 0; j < cols; j += 1) dp[j] = j;

  for (let i = 1; i < rows; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j < cols; j += 1) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = Math.min(prev, dp[j], dp[j - 1]) + 1;
      }
      prev = temp;
    }
  }
  return dp[cols - 1];
}

export function expandQueryTokens(rawQuery: string): {
  rawLower: string;
  primaryTokens: string[];
  expandedTokens: string[];
} {
  const rawLower = rawQuery.trim().toLowerCase();
  if (!rawLower) {
    return { rawLower: '', primaryTokens: [], expandedTokens: [] };
  }

  const primaryTokens = rawLower.split(/\s+/).filter((t) => t.length > 0);
  const expanded = new Set<string>(primaryTokens);

  primaryTokens.forEach((tok) => {
    if (SEARCH_SYNONYM_MAP[tok]) {
      SEARCH_SYNONYM_MAP[tok].forEach((syn) => expanded.add(syn));
    }
    // Prefix synonym matching (e.g. "electri" matches "electric")
    if (tok.length >= 3) {
      Object.entries(SEARCH_SYNONYM_MAP).forEach(([key, syns]) => {
        if (key.startsWith(tok) || (key.length >= 4 && boundedLevenshtein(tok, key) <= 1)) {
          syns.forEach((syn) => expanded.add(syn));
        }
      });
    }
  });

  return {
    rawLower,
    primaryTokens,
    expandedTokens: Array.from(expanded),
  };
}

export function findHighlightRanges(text: string, tokens: string[]): MatchRange[] {
  if (!text || tokens.length === 0) return [];
  const lower = text.toLowerCase();
  const rawRanges: MatchRange[] = [];

  tokens.forEach((tok) => {
    if (tok.length < 2) return;
    let idx = lower.indexOf(tok);
    while (idx !== -1) {
      rawRanges.push({ start: idx, end: idx + tok.length });
      idx = lower.indexOf(tok, idx + tok.length);
    }
  });

  if (rawRanges.length === 0) return [];
  rawRanges.sort((a, b) => a.start - b.start);

  const merged: MatchRange[] = [rawRanges[0]];
  for (let i = 1; i < rawRanges.length; i += 1) {
    const prev = merged[merged.length - 1];
    const curr = rawRanges[i];
    if (curr.start <= prev.end) {
      prev.end = Math.max(prev.end, curr.end);
    } else {
      merged.push(curr);
    }
  }
  return merged;
}

export function scoreRecordMatch(record: SearchableRecord, rawQuery: string): number {
  const { rawLower, primaryTokens, expandedTokens } = expandQueryTokens(rawQuery);
  if (!rawLower) return 0;

  const titleLower = record.title.toLowerCase();
  const subLower = record.subtitle.toLowerCase();
  const groupLower = record.groupLabel.toLowerCase();
  const keywordCorpus = record.keywords.join(' ').toLowerCase();

  let score = 0;

  // Exact full phrase bonuses
  if (titleLower === rawLower) score += 120;
  else if (titleLower.startsWith(rawLower)) score += 90;
  else if (titleLower.includes(rawLower)) score += 72;

  if (subLower.includes(rawLower)) score += 35;
  if (keywordCorpus.includes(rawLower)) score += 30;

  // Token-level scoring (AND-weighted for primary tokens)
  let primaryMatchedCount = 0;
  primaryTokens.forEach((tok) => {
    let tokenMatched = false;
    if (titleLower.includes(tok)) {
      score += titleLower.startsWith(tok) ? 45 : 32;
      tokenMatched = true;
    }
    if (subLower.includes(tok)) {
      score += 18;
      tokenMatched = true;
    }
    if (groupLower.includes(tok)) {
      score += 14;
      tokenMatched = true;
    }
    if (keywordCorpus.includes(tok)) {
      score += 16;
      tokenMatched = true;
    }

    // Typo tolerance on title words when direct substring missed
    if (!tokenMatched && tok.length >= 4) {
      const titleWords = titleLower.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
      for (const word of titleWords) {
        if (boundedLevenshtein(tok, word) <= 1) {
          score += 22;
          tokenMatched = true;
          break;
        }
      }
    }

    if (tokenMatched) primaryMatchedCount += 1;
  });

  if (primaryMatchedCount === primaryTokens.length && primaryTokens.length > 1) {
    score += 24;
  }

  // Synonym / symptom matches
  expandedTokens.forEach((syn) => {
    if (primaryTokens.includes(syn)) return;
    if (titleLower.includes(syn)) score += 18;
    else if (keywordCorpus.includes(syn) || subLower.includes(syn)) score += 12;
  });

  if (score > 0 && record.priorityWeight) {
    score += record.priorityWeight;
  }

  return score;
}

export function suggestSpellingAlternatives(
  rawQuery: string,
  records: SearchableRecord[]
): string[] {
  const q = rawQuery.trim().toLowerCase();
  if (q.length < 3) return [];

  const candidates = new Set<string>([
    'AC Services',
    'Home Cleaning',
    'Plumbing',
    'Electrician',
    'Swiggy Delivery',
    'Maintenance Bill',
    'Smart Meter',
    'Swimming Pool',
    'Pest Control',
    'Security Kiosk',
    'Water Tank',
  ]);
  records.slice(0, 40).forEach((r) => {
    const firstTwo = r.title.split(/\s+/).slice(0, 2).join(' ');
    if (firstTwo.length >= 4) candidates.add(firstTwo);
  });

  const scored = Array.from(candidates)
    .map((label) => {
      const words = label.toLowerCase().split(/\s+/);
      const bestDist = Math.min(...words.map((w) => boundedLevenshtein(q, w)));
      return { label, dist: bestDist };
    })
    .filter((entry) => entry.dist <= 2)
    .sort((a, b) => a.dist - b.dist);

  return scored.slice(0, 3).map((s) => s.label);
}
