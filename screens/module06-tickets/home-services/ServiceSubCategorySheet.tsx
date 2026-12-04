import React from 'react';
import { X } from 'lucide-react';
import { InstantBolt3D } from './HomeServices3DIcons';
import { PhoneBottomSheet } from './PhoneBottomSheet';
import { ServiceImageThumb } from './ServiceImageThumb';
import type { SubCategoryOption } from './homeServicesData';

interface ServiceSubCategorySheetProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  options: SubCategoryOption[];
  onSelectOption: (option: SubCategoryOption) => void;
  onClose: () => void;
}

export const ServiceSubCategorySheet: React.FC<ServiceSubCategorySheetProps> = ({
  title,
  subtitle = 'Select a service to view verified rates & availability',
  badgeText,
  options,
  onSelectOption,
  onClose,
}) => (
  <PhoneBottomSheet onClose={onClose}>
    {/* Bottom Sheet Header */}
    <div className="flex items-start justify-between gap-3 pt-0.5">
      <div className="flex flex-col gap-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {title}
          </h3>
          {badgeText && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] text-[10.5px] font-extrabold whitespace-nowrap">
              <InstantBolt3D size={12} />
              <span>{badgeText}</span>
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
          {subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-600 dark:text-slate-200 flex items-center justify-center shrink-0 press-scale"
        aria-label={`Close ${title}`}
      >
        <X size={16} strokeWidth={2.4} />
      </button>
    </div>

    {/* Breathable 3-Column 3D Vector Option Grid */}
    <div className="grid grid-cols-3 gap-2.5 pt-1">
      {options.map((opt) => {
        const Icon3D = opt.Icon3D;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelectOption(opt)}
            className="p-2 rounded-2xl bg-slate-50/90 hover:bg-[#E8FBF0]/60 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/50 border border-slate-200/70 hover:border-[#04BB49]/50 dark:border-white/10 flex flex-col items-center justify-between gap-2 text-center transition-all press-scale min-h-[112px]"
          >
            <ServiceImageThumb
              src={opt.imageUrl}
              hint={`${opt.targetCategoryId} ${opt.title}`}
              alt={opt.title}
              className="w-full aspect-[4/3] rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200/50 dark:border-white/10 overflow-hidden"
              fallback={<Icon3D size={28} />}
            />
            <div className="w-full space-y-0.5 px-0.5 pb-0.5">
              <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100 leading-tight block line-clamp-2">
                {opt.title}
              </span>
              {opt.quickPrice && (
                <span className="text-[10px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A] block">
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
