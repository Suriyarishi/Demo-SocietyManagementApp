import React from 'react';
import { X } from 'lucide-react';
import { InstantBolt3D } from './HomeServices3DIcons';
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
  <div
    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200"
    onClick={onClose}
  >
    <div
      className="w-full max-w-[380px] rounded-t-[28px] sm:rounded-[28px] bg-white dark:bg-obsidian-900 border border-slate-200/90 dark:border-obsidian-800 p-5 pb-6 shadow-2xl flex flex-col gap-4 text-left animate-in slide-in-from-bottom duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Sheet Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {title}
          </h3>
          {badgeText && (
            <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-600/10 dark:bg-indigo-500/20 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-[11px] font-extrabold">
              <InstantBolt3D size={14} />
              <span>{badgeText}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-obsidian-800 dark:hover:bg-obsidian-750 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 press-scale"
          aria-label={`Close ${title}`}
        >
          <X size={16} strokeWidth={2.4} />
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
              className="p-3 rounded-2xl glass-card hover:border-emerald-500/60 flex flex-col items-center justify-between gap-2 text-center transition-all press-scale min-h-[104px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50/90 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shadow-2xs">
                <Icon3D size={30} />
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
    </div>
  </div>
);
