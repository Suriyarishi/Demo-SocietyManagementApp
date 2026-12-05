import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Badge } from '../../../components/UIComponents';
import { ServiceImageThumb } from '../../module06-tickets/home-services/ServiceImageThumb';
import { SearchEntityIcon3D } from './SearchModule3DGraphics';
import type { MatchRange, RankedSearchResult } from './searchTypes';

interface HighlightedTextProps {
  text: string;
  ranges: MatchRange[];
}

const HighlightedText: React.FC<HighlightedTextProps> = ({ text, ranges }) => {
  if (!ranges || ranges.length === 0) {
    return <>{text}</>;
  }

  const segments: React.ReactNode[] = [];
  let cursor = 0;

  ranges.forEach((range, idx) => {
    if (range.start > cursor) {
      segments.push(<span key={`plain_${idx}`}>{text.slice(cursor, range.start)}</span>);
    }
    segments.push(
      <mark
        key={`mark_${idx}`}
        className="bg-[#D0F7E0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] rounded px-0.5 font-extrabold"
      >
        {text.slice(range.start, range.end)}
      </mark>
    );
    cursor = range.end;
  });

  if (cursor < text.length) {
    segments.push(<span key="tail">{text.slice(cursor)}</span>);
  }

  return <>{segments}</>;
};

interface SearchResultCardProps {
  result: RankedSearchResult;
  isTopMatch?: boolean;
  onSelect: (result: RankedSearchResult) => void;
}

export const SearchResultCard: React.FC<SearchResultCardProps> = ({
  result,
  isTopMatch = false,
  onSelect,
}) => {
  const { record, matchRanges } = result;

  const badgeVariantMap = {
    emerald: 'emerald' as const,
    amber: 'amber' as const,
    crimson: 'crimson' as const,
    neutral: 'neutral' as const,
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(result)}
      className={`w-full min-h-[68px] p-3 rounded-2xl text-left flex items-center justify-between gap-3 transition-all press-scale group cursor-pointer ${
        isTopMatch
          ? 'bg-gradient-to-r from-[#E8FBF0]/90 via-white to-white dark:from-[#0A2E18]/70 dark:via-[#0B0F19] dark:to-[#0B0F19] border border-[#04BB49]/45 dark:border-[#0ECD5A]/45 shadow-sm'
          : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 hover:border-[#04BB49]/50 dark:hover:border-[#0ECD5A]/40 shadow-2xs'
      }`}
    >
      {/* Left: Visual Anchor (44x44pt Photo or 3D Icon) */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {record.imageUrl ? (
          <ServiceImageThumb
            src={record.imageUrl}
            hint={`${record.groupLabel} ${record.title}`}
            alt={record.title}
            className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
            fallback={<SearchEntityIcon3D iconKey={record.iconKey} size={24} />}
          />
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#04BB49]/40 transition-colors">
            <SearchEntityIcon3D iconKey={record.iconKey} size={25} />
          </div>
        )}

        {/* Center: Minimal 2-Line Hierarchy */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <h4 className="text-[13px] font-extrabold text-slate-900 dark:text-white leading-tight truncate">
              <HighlightedText text={record.title} ranges={matchRanges} />
            </h4>
            <span className="shrink-0">
              <Badge variant={badgeVariantMap[record.badgeTone]} size="sm">
                {record.badgeText}
              </Badge>
            </span>
          </div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate mt-1">
            {record.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Single Action Pill or Price Token */}
      <div className="flex items-center gap-1.5 shrink-0">
        {record.priceText ? (
          <div className="text-right">
            <span className="text-[12px] font-mono font-extrabold text-slate-900 dark:text-white block">
              {record.priceText}
            </span>
            <span className="text-[10px] font-bold text-[#038334] dark:text-[#0ECD5A] block">
              {record.actionLabel}
            </span>
          </div>
        ) : (
          <span className="h-8 px-2.5 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/25 text-[11px] font-bold flex items-center gap-0.5 group-hover:bg-[#04BB49] group-hover:text-white transition-colors">
            <span>{record.actionLabel}</span>
            <ChevronRight size={12} strokeWidth={2.5} />
          </span>
        )}
      </div>
    </button>
  );
};
