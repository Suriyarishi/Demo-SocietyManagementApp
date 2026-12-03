import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Minus,
  Plus,
  ShieldAlert,
  Star,
  X,
} from 'lucide-react';
import { Button } from '../../../components/UIComponents';
import { SearchOrb3D } from '../../../components/3d/Module3DIcons';
import { CartBasket3D, PromoTicket3D, VipCrown3D } from './HomeServices3DIcons';
import { PhoneBottomSheet } from './PhoneBottomSheet';
import { ServiceImageThumb } from './ServiceImageThumb';
import {
  CLEANING_PROPERTY_FILTERS,
  PACKAGE_TIERS_CATALOG,
  getServiceCategoryIcon3D,
  type CartServiceItem,
  type PackageTierPlan,
} from './homeServicesData';

interface ServiceCatalogViewProps {
  categoryTitle: string;
  initialPropertyFilter?: string;
  unitLabel: string;
  cartItems: CartServiceItem[];
  onBack: () => void;
  onOpenCart: () => void;
  onAddOrIncrementPlan: (plan: PackageTierPlan) => void;
  onDecrementPlan: (planId: string) => void;
  onCopyPromo: (code: string) => void;
}

export const ServiceCatalogView: React.FC<ServiceCatalogViewProps> = ({
  categoryTitle,
  initialPropertyFilter = 'all',
  unitLabel,
  cartItems,
  onBack,
  onOpenCart,
  onAddOrIncrementPlan,
  onDecrementPlan,
  onCopyPromo,
}) => {
  const [selectedPropertyFilter, setSelectedPropertyFilter] = useState<string>(initialPropertyFilter);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [detailPlan, setDetailPlan] = useState<PackageTierPlan | null>(null);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredPlans = PACKAGE_TIERS_CATALOG.filter((plan) => {
    const matchesGroup =
      selectedPropertyFilter === 'all' || plan.groupKey === selectedPropertyFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      plan.groupTitle.toLowerCase().includes(q) ||
      plan.tierName.toLowerCase().includes(q) ||
      plan.bullets.some((b) => b.toLowerCase().includes(q));
    return matchesGroup && matchesQuery;
  });

  const groupedPlans: { groupTitle: string; plans: PackageTierPlan[] }[] = [];
  filteredPlans.forEach((plan) => {
    const existing = groupedPlans.find((g) => g.groupTitle === plan.groupTitle);
    if (existing) existing.plans.push(plan);
    else groupedPlans.push({ groupTitle: plan.groupTitle, plans: [plan] });
  });

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#F8FAFC] dark:bg-[#070A11] pb-24 text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4">
        {/* Clean Minimal Sticky Header */}
        <header className="px-4 py-3 glass-dock sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
              aria-label="Back to Services Hub"
            >
              <ArrowLeft size={18} strokeWidth={2.3} />
            </button>
            <div className="min-w-0">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                {categoryTitle}
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                {unitLabel} • ★ 4.74 Verified Packages
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="h-9 px-3 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white press-scale shrink-0"
          >
            <CartBasket3D size={16} />
            {totalCartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#04BB49] text-white text-[10px] font-extrabold leading-none">
                {totalCartCount}
              </span>
            )}
          </button>
        </header>

        {/* Search + Single-Row Scrollable Property Chips (Saves 180px above fold) */}
        <div className="px-4 flex flex-col gap-3">
          <div className="relative flex items-center h-11 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/90 dark:border-white/10 focus-within:border-[#04BB49] shadow-2xs transition-all">
            <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-white/5 flex items-center justify-center shrink-0 ml-2 mr-2.5">
              <SearchOrb3D size={15} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search packages in ${categoryTitle}...`}
              className="w-full h-full pr-4 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-medium outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <button
              type="button"
              onClick={() => setSelectedPropertyFilter('all')}
              className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                selectedPropertyFilter === 'all'
                  ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                  : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              All Types
            </button>
            {CLEANING_PROPERTY_FILTERS.map((flt) => {
              const isSelected = selectedPropertyFilter === flt.id;
              return (
                <button
                  key={flt.id}
                  type="button"
                  onClick={() =>
                    setSelectedPropertyFilter((prev) => (prev === flt.id ? 'all' : flt.id))
                  }
                  className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                      : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {flt.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single-Row Promo Pill */}
        <div className="px-4">
          <div className="px-3.5 py-2.5 rounded-2xl bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/60 border border-[#04BB49]/30 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <PromoTicket3D size={20} />
              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                Flat ₹200 OFF • <span className="font-mono text-[#038334] dark:text-[#0ECD5A]">NEWCLEAN200</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onCopyPromo('NEWCLEAN200')}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0F172A] text-[#038334] dark:text-[#0ECD5A] text-[11px] font-extrabold flex items-center gap-1 shrink-0 press-scale"
            >
              <Copy size={11} />
              <span>Copy</span>
            </button>
          </div>
        </div>

        {/* Clean Minimal Package Cards */}
        <div className="px-4 flex flex-col gap-5">
          {groupedPlans.length > 0 ? (
            groupedPlans.map((group) => (
              <div key={group.groupTitle} className="flex flex-col gap-3">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {group.groupTitle}
                </h3>

                <div className="flex flex-col gap-3">
                  {group.plans.map((plan) => {
                    const qty = cartItems.find((c) => c.id === plan.id)?.quantity ?? 0;
                    const PlanIcon3D = getServiceCategoryIcon3D(plan.category);
                    return (
                      <div
                        key={plan.id}
                        className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <ServiceImageThumb
                              hint={`${plan.category} ${plan.groupTitle}`}
                              alt={`${plan.groupTitle} ${plan.tierName}`}
                              className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                              fallback={
                                plan.tierName === 'Elite' ? (
                                  <VipCrown3D size={24} />
                                ) : (
                                  <PlanIcon3D size={24} />
                                )
                              }
                            />

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="text-[15px] font-extrabold text-slate-900 dark:text-white leading-tight">
                                  {plan.tierName}
                                </h4>
                                <span
                                  className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded-full ${
                                    plan.tierName === 'Elite'
                                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                      : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                                  }`}
                                >
                                  {plan.tierName === 'Elite' ? 'Best Value' : 'Verified'}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                                <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                                  <Star size={11} className="fill-current" />
                                  {plan.rating}
                                </span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock size={11} />
                                  {plan.durationLabel}
                                </span>
                              </div>
                            </div>
                          </div>

                          <span className="text-base font-extrabold font-mono text-slate-900 dark:text-white shrink-0">
                            ₹{plan.price.toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* Clean Checkmark Scope List */}
                        <div className="space-y-1.5 pt-2.5 border-t border-slate-100 dark:border-white/5">
                          {plan.bullets.slice(0, 3).map((b) => (
                            <div key={b} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                              <Check size={13} className="text-[#04BB49] shrink-0 mt-0.5" strokeWidth={2.6} />
                              <span className="leading-snug">{b}</span>
                            </div>
                          ))}
                        </div>

                        {/* Action Footer Row */}
                        <div className="pt-1 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailPlan(plan)}
                            className="text-xs font-bold text-[#038334] dark:text-[#0ECD5A] flex items-center gap-0.5"
                          >
                            <span>Scope &amp; policy</span>
                            <ChevronRight size={13} />
                          </button>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onAddOrIncrementPlan(plan)}
                              className="h-9 px-4 rounded-xl bg-slate-900 hover:bg-[#04BB49] dark:bg-[#04BB49] text-white font-bold text-xs transition-colors press-scale"
                            >
                              + Add
                            </button>
                          ) : (
                            <div className="h-9 px-1.5 rounded-xl bg-[#04BB49] text-white font-bold text-xs flex items-center gap-2.5 shadow-xs">
                              <button
                                type="button"
                                onClick={() => onDecrementPlan(plan.id)}
                                className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                                aria-label={`Decrease ${plan.tierName}`}
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-mono min-w-[12px] text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => onAddOrIncrementPlan(plan)}
                                className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                                aria-label={`Increase ${plan.tierName}`}
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-center flex flex-col items-center gap-2">
              <SearchOrb3D size={32} />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                No matching packages
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedPropertyFilter('all');
                }}
                className="mt-1 px-4 py-2 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-xs font-bold press-scale"
              >
                Show All Packages
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Grounded Sticky Proceed to Cart Footer */}
      {totalCartCount > 0 && (
        <div className="sticky bottom-0 left-0 right-0 z-30 mt-4 px-4 py-3 glass-dock border-t border-slate-200/80 dark:border-white/10">
          <Button onClick={onOpenCart} size="lg" className="shadow-lg shadow-[#04BB49]/20">
            View Cart ({totalCartCount}) • ₹{totalCartAmount.toLocaleString('en-IN')}
          </Button>
        </div>
      )}

      {/* Plan Scope, Materials & Policy Bottom Sheet */}
      {detailPlan && (
        <PhoneBottomSheet onClose={() => setDetailPlan(null)}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10.5px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider block">
                {detailPlan.groupTitle}
              </span>
              <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {detailPlan.tierName} Package
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setDetailPlan(null)}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 flex items-center justify-center"
              aria-label="Close Details"
            >
              <X size={15} />
            </button>
          </div>

          <ServiceImageThumb
            hint={`${detailPlan.category} ${detailPlan.groupTitle}`}
            alt={detailPlan.groupTitle}
            className="w-full aspect-[16/9] rounded-2xl bg-slate-100 dark:bg-white/5 overflow-hidden"
          />

          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
              What&apos;s Included
            </span>
            {detailPlan.bullets.map((b) => (
              <div
                key={b}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
              >
                <Check size={14} className="text-[#04BB49] shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex flex-col gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Cleaning Materials:</span>
              <span className="font-bold text-slate-900 dark:text-white">Included</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Estimated Duration:</span>
              <span className="font-bold text-slate-900 dark:text-white">{detailPlan.durationLabel}</span>
            </div>
            <div className="flex items-start gap-1.5 pt-1 border-t border-slate-200/60 dark:border-white/10 text-slate-500 dark:text-slate-400">
              <ShieldAlert size={13} className="shrink-0 mt-0.5 text-amber-500" />
              <span>Free cancellation or rescheduling up to 12 hours prior to slot.</span>
            </div>
          </div>

          <Button
            size="lg"
            onClick={() => {
              onAddOrIncrementPlan(detailPlan);
              setDetailPlan(null);
            }}
          >
            Add to Cart • ₹{detailPlan.price.toLocaleString('en-IN')}
          </Button>
        </PhoneBottomSheet>
      )}
    </div>
  );
};
