import React from 'react';
import { X } from 'lucide-react';
import { InstantBolt3D } from './HomeServices3DIcons';
import { PhoneBottomSheet } from './PhoneBottomSheet';
import type { SubCategoryOption } from './homeServicesData';

interface ServiceSubCategorySheetProps {
  title: string;
  badgeText?: string;
  options: SubCategoryOption[];
  onSelectOption: (option: SubCategoryOption) => void;
  onClose: () => void;
}

export const ServiceSubCategorySheet: React.FC<ServiceSubCategorySheetProps> = ({
  title,
  badgeText,
  options,
  onSelectOption,
  onClose,
}) => (
  <PhoneBottomSheet onClose={onClose}>
    {/* Bottom Sheet Header */}
    <div className="flex items-start justify-between gap-2">
      <div className="flex flex-col gap-1">
        <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {title}
        </h3>
        {badgeText && (
          <span className="self-start inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600/10 dark:bg-indigo-500/20 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold">
            <InstantBolt3D size={13} />
            <span>{badgeText}</span>
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-obsidian-800 dark:hover:bg-obsidian-750 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 press-scale"
        aria-label={`Close ${title}`}
      >
        <X size={15} strokeWidth={2.4} />
      </button>
    </div>

    {/* 3-Column 3D Vector Option Grid */}
    <div className="grid grid-cols-3 gap-2.5">
      {options.map((opt) => {
        const Icon3D = opt.Icon3D;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelectOption(opt)}
            className="p-2.5 rounded-2xl glass-card hover:border-emerald-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04BB49]/50 flex flex-col items-center justify-between gap-1.5 text-center transition-all press-scale min-h-[96px]"
          >
            <div className="w-11 h-11 rounded-2xl bg-slate-50/90 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shadow-2xs">
              <Icon3D size={28} />
            </div>
            <div className="w-full">
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-tight block line-clamp-2">
                {opt.title}
              </span>
              {opt.quickPrice && (
                <span className="text-[9.5px] font-mono font-bold text-emerald-600 dark:text-emerald-400 block mt-0.5">
                  ₹{opt.quickPrice}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  </PhoneBottomSheet>
);
