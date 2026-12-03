import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Copy,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { Button } from '../../../components/UIComponents';
import { SearchOrb3D } from '../../../components/3d/Module3DIcons';
import { CartBasket3D, PromoTicket3D, VipCrown3D } from './HomeServices3DIcons';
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

  // Group plans by groupTitle cleanly (Furnished Apartment, Unfurnished Apartment, etc.)
  const groupedPlans: { groupTitle: string; plans: PackageTierPlan[] }[] = [];
  filteredPlans.forEach((plan) => {
    const existing = groupedPlans.find((g) => g.groupTitle === plan.groupTitle);
    if (existing) existing.plans.push(plan);
    else groupedPlans.push({ groupTitle: plan.groupTitle, plans: [plan] });
  });

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-24 text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4">
        {/* Sticky Top Bar */}
        <div className="px-4 py-2.5 glass-dock sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
              aria-label="Back to Services Hub"
            >
              <ArrowLeft size={17} strokeWidth={2.4} />
            </button>
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                {categoryTitle}
              </h2>
              <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-semibold block truncate">
                {unitLabel} • ★ 4.74 (311.7k+ bookings)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative h-9 px-2.5 rounded-xl glass-pill flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white press-scale shrink-0"
          >
            <CartBasket3D size={17} />
            <span>Cart</span>
            {totalCartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#04BB49] text-white text-[10px] font-extrabold leading-none">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>

        {/* Search Input */}
        <div className="px-4">
          <div className="relative flex items-center h-[48px] rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900/90 focus-within:bg-white dark:focus-within:bg-obsidian-900 focus-within:border-cobalt-600 focus-within:ring-4 focus-within:ring-cobalt-500/15 shadow-2xs transition-all">
            <div className="w-8 h-8 rounded-xl bg-white dark:bg-obsidian-800 border border-slate-200/90 dark:border-obsidian-700 flex items-center justify-center shrink-0 ml-2 mr-2.5">
              <SearchOrb3D size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search inside ${categoryTitle}...`}
              className="w-full h-full pr-10 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-semibold outline-none"
            />
          </div>
        </div>

        {/* 6-Tile Property Sub-Type Filter Grid */}
        <div className="px-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Property &amp; Scope
            </span>
            {selectedPropertyFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedPropertyFilter('all')}
                className="text-[11px] font-bold text-cobalt-600 dark:text-cobalt-400 hover:underline"
              >
                Show All Types
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {CLEANING_PROPERTY_FILTERS.map((flt) => {
              const Icon3D = flt.Icon3D;
              const isSelected = selectedPropertyFilter === flt.id;
              return (
                <button
                  key={flt.id}
                  type="button"
                  onClick={() =>
                    setSelectedPropertyFilter((prev) => (prev === flt.id ? 'all' : flt.id))
                  }
                  className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 text-center transition-all press-scale ${
                    isSelected
                      ? 'border-[#04BB49] bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/70 ring-1 ring-[#04BB49]/30'
                      : 'glass-card hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  <Icon3D size={24} />
                  <span className="text-[10.5px] font-bold text-slate-800 dark:text-slate-100 leading-tight">
                    {flt.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* First Cleaning Offer Strip */}
        <div className="px-4">
          <div className="p-3 rounded-2xl bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/60 border border-[#04BB49]/30 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <PromoTicket3D size={24} />
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                  First Cleaning Booking Offer
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate block">
                  Flat ₹200 OFF • Code <span className="font-mono">NEWCLEAN200</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onCopyPromo('NEWCLEAN200')}
              className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-obsidian-900 border border-[#04BB49]/40 text-[#038334] dark:text-[#0ECD5A] text-[10.5px] font-extrabold flex items-center gap-1 shrink-0 press-scale"
            >
              <Copy size={12} />
              <span>Copy</span>
            </button>
          </div>
        </div>

        {/* Grouped Tiered Packages (Essential / Premium / Elite) */}
        <div className="px-4 flex flex-col gap-5">
          {groupedPlans.map((group) => (
            <div key={group.groupTitle} className="flex flex-col gap-2.5">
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
                      className="p-4 rounded-3xl glass-card flex flex-col gap-3 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0">
                            {plan.tierName === 'Elite' ? (
                              <VipCrown3D size={22} />
                            ) : (
                              <PlanIcon3D size={22} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                                {plan.tierName}
                              </h4>
                              <span
                                className={`text-[9.5px] font-extrabold px-1.5 py-0.5 rounded-md uppercase ${
                                  plan.tierName === 'Elite'
                                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                                    : plan.tierName === 'Premium'
                                    ? 'bg-cobalt-500/15 text-cobalt-700 dark:text-cobalt-300'
                                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                }`}
                              >
                                {plan.tierName === 'Elite' ? 'Best Value' : 'Verified'}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex-wrap">
                              <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                                <Star size={11} className="fill-current" />
                                {plan.rating} ({plan.reviewsLabel})
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock size={11} />
                                {plan.durationLabel}
                              </span>
                            </div>

                            <span className="text-base font-extrabold font-mono text-slate-900 dark:text-white block mt-1">
                              ₹{plan.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        {/* Add / Qty Stepper Control + Options Caption */}
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onAddOrIncrementPlan(plan)}
                              className="h-9 px-4 rounded-xl bg-[#E8FBF0] hover:bg-[#04BB49] text-[#038334] hover:text-white dark:bg-[#0A2E18] dark:text-[#0ECD5A] dark:hover:bg-[#04BB49] dark:hover:text-white border border-[#04BB49]/40 font-extrabold text-xs transition-colors press-scale"
                            >
                              Add
                            </button>
                          ) : (
                            <div className="h-9 px-1.5 rounded-xl bg-[#04BB49] text-white font-bold text-xs flex items-center gap-2 shadow-sm">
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
                          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                            {plan.optionsCount} options
                          </span>
                        </div>
                      </div>

                      {/* Bullet Inclusions */}
                      <ul className="space-y-1 pl-3 border-t border-slate-200/70 dark:border-white/10 pt-2.5 text-[11.5px] text-slate-600 dark:text-slate-300 list-disc">
                        {plan.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => setDetailPlan(plan)}
                        className="self-start text-[11px] font-bold text-cobalt-600 dark:text-cobalt-400 hover:underline flex items-center gap-0.5"
                      >
                        <span>View details</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Proceed to Cart Footer */}
      {totalCartCount > 0 && (
        <div className="sticky bottom-3 left-0 right-0 px-4 z-30 pt-3">
          <Button onClick={onOpenCart} size="lg" className="shadow-xl shadow-cobalt-600/30">
            View Cart ({totalCartCount} {totalCartCount === 1 ? 'service' : 'services'}) • ₹
            {totalCartAmount.toLocaleString('en-IN')}
          </Button>
        </div>
      )}

      {/* Plan Inclusions Modal */}
      {detailPlan && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setDetailPlan(null)}
        >
          <div
            className="w-full max-w-[340px] p-5 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-800 shadow-2xl flex flex-col gap-3 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  {detailPlan.groupTitle}
                </span>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {detailPlan.tierName} Plan
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setDetailPlan(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-500 flex items-center justify-center"
                aria-label="Close Details"
              >
                <X size={15} />
              </button>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
              {detailPlan.bullets.map((b) => (
                <div key={b} className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-850">
                  ✓ {b}
                </div>
              ))}
            </div>

            <Button
              size="md"
              onClick={() => {
                onAddOrIncrementPlan(detailPlan);
                setDetailPlan(null);
              }}
            >
              Add to Cart • ₹{detailPlan.price.toLocaleString('en-IN')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
