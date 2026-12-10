import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Ban,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Minus,
  Package,
  Plus,
  ShieldAlert,
  Star,
  X,
} from 'lucide-react';
import { Button } from '../../../components/UIComponents';
import { SearchOrb3D } from '../../../components/3d/Module3DIcons';
import { CartBasket3D, PromoTicket3D, VipCrown3D } from './HomeServices3DIcons';
import { PhoneBottomSheet } from './PhoneBottomSheet';
import { ServiceImageThumb, resolveServiceImageUrl } from './ServiceImageThumb';
import {
  CLEANING_PROPERTY_FILTERS,
  PACKAGE_TIERS_CATALOG,
  getServiceCategoryIcon3D,
  type CartServiceItem,
  type PackageTierPlan,
} from './homeServicesData';
import { useOptionalHomeServices } from './HomeServicesContext';
import { formatServicePricingSummary, resolveCategoryIcon3D } from './serviceEngine';
import type { ServiceCatalogueRecord } from './schema';

interface ServiceCatalogViewProps {
  categoryId?: string;
  categoryTitle: string;
  initialSubcategoryId?: string;
  initialPropertyFilter?: string;
  unitLabel: string;
  cartItems: CartServiceItem[];
  onBack: () => void;
  onOpenCart: () => void;
  onAddOrIncrementPlan: (plan: PackageTierPlan) => void;
  onDecrementPlan: (planId: string) => void;
  onAddOrIncrementService?: (service: ServiceCatalogueRecord) => void;
  onCopyPromo: (code: string) => void;
}

interface UnifiedDetailModalItem {
  id: string;
  title: string;
  groupOrCategory: string;
  imageHint: string;
  imageUrl?: string;
  priceLabel: string;
  priceNote: string;
  durationLabel: string;
  materialLabel: string;
  taxLabel: string;
  included: string[];
  excluded: string[];
  cancellationRule: string;
  onAddToCart: () => void;
}

function formatDurationMinutes(mins?: number): string {
  if (!mins) return '45 mins';
  if (mins >= 1440) {
    const days = Math.round(mins / 1440);
    return `${days} ${days === 1 ? 'day' : 'days'} turnaround`;
  }
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hrs} hr ${rem} mins` : `${hrs} ${hrs === 1 ? 'hr' : 'hrs'}`;
  }
  return `${mins} mins`;
}

function formatMaterialRule(type: ServiceCatalogueRecord['material_charge_type']): string {
  if (type === 'INCLUDED') return 'Materials Included';
  if (type === 'EXTRA') return 'Spares / Material Extra';
  return 'Charged As Per Usage';
}

export const ServiceCatalogView: React.FC<ServiceCatalogViewProps> = ({
  categoryId = 'cat_cleaning',
  categoryTitle,
  initialSubcategoryId = 'all',
  initialPropertyFilter = 'all',
  unitLabel,
  cartItems,
  onBack,
  onOpenCart,
  onAddOrIncrementPlan,
  onDecrementPlan,
  onAddOrIncrementService,
  onCopyPromo,
}) => {
  const ctx = useOptionalHomeServices();
  const isCleaningCategory = categoryId === 'cat_cleaning';

  const [selectedPropertyFilter, setSelectedPropertyFilter] = useState<string>(initialPropertyFilter);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>(initialSubcategoryId);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [detailModal, setDetailModal] = useState<UnifiedDetailModalItem | null>(null);

  useEffect(() => {
    setSelectedPropertyFilter(initialPropertyFilter);
    setSelectedSubcategoryId(initialSubcategoryId);
    setSearchQuery('');
  }, [categoryId, initialPropertyFilter, initialSubcategoryId]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const categorySubcategories = useMemo(() => {
    if (!ctx) return [];
    return ctx.subcategories
      .filter((sc) => sc.category_id === categoryId && sc.is_active)
      .sort((a, b) => a.display_order - b.display_order);
  }, [ctx, categoryId]);

  const categoryServices = useMemo(() => {
    if (!ctx) return [];
    return ctx.services.filter(
      (srv) =>
        srv.category_id === categoryId &&
        srv.is_active &&
        srv.service_area_ids.includes(ctx.activeSocietyId)
    );
  }, [ctx, categoryId]);

  // Select the most relevant coupon for THIS category (never show Cleaning promo inside AC Services)
  const relevantCoupon = useMemo(() => {
    if (!ctx) return null;
    const eligible = ctx.coupons.filter(
      (c) =>
        c.offer_status === 'ACTIVE' &&
        (!c.society_ids || c.society_ids.includes(ctx.activeSocietyId))
    );
    const exactMatch = eligible.find((c) => c.applicable_category_ids?.includes(categoryId));
    return exactMatch ?? eligible.find((c) => !c.applicable_category_ids) ?? eligible[0] ?? null;
  }, [ctx, categoryId]);

  const policyMap = useMemo(() => {
    const map: Record<string, string> = {};
    ctx?.cancellationPolicies.forEach((p) => {
      map[p.cancellation_policy_id] = p.policy_description;
    });
    return map;
  }, [ctx]);

  const q = searchQuery.trim().toLowerCase();

  // Filtered Home Cleaning Tier Packages (used when viewing Home Cleaning)
  const showCleaningPackages =
    isCleaningCategory &&
    (selectedSubcategoryId === 'all' || selectedSubcategoryId === 'sub_cl_full' || selectedPropertyFilter !== 'all');

  const filteredCleaningPlans = useMemo(() => {
    if (!showCleaningPackages) return [];
    return PACKAGE_TIERS_CATALOG.filter((plan) => {
      const matchesGroup =
        selectedPropertyFilter === 'all' || plan.groupKey === selectedPropertyFilter;
      const matchesQuery =
        !q ||
        plan.groupTitle.toLowerCase().includes(q) ||
        plan.tierName.toLowerCase().includes(q) ||
        plan.bullets.some((b) => b.toLowerCase().includes(q));
      return matchesGroup && matchesQuery;
    });
  }, [showCleaningPackages, selectedPropertyFilter, q]);

  const groupedCleaningPlans = useMemo(() => {
    const groups: { groupTitle: string; plans: PackageTierPlan[] }[] = [];
    filteredCleaningPlans.forEach((plan) => {
      const existing = groups.find((g) => g.groupTitle === plan.groupTitle);
      if (existing) existing.plans.push(plan);
      else groups.push({ groupTitle: plan.groupTitle, plans: [plan] });
    });
    return groups;
  }, [filteredCleaningPlans]);

  // Filtered Category Services for ALL 15 categories
  const filteredDomainServices = useMemo(() => {
    return categoryServices.filter((srv) => {
      const matchesSub =
        selectedSubcategoryId === 'all' || srv.subcategory_id === selectedSubcategoryId;
      const matchesQuery =
        !q ||
        srv.service_name.toLowerCase().includes(q) ||
        srv.service_description.toLowerCase().includes(q) ||
        srv.included_items.some((i) => i.toLowerCase().includes(q));
      return matchesSub && matchesQuery;
    });
  }, [categoryServices, selectedSubcategoryId, q]);

  const categoryImageFallback = resolveServiceImageUrl(categoryId);

  const handleOpenCleaningDetail = (plan: PackageTierPlan) => {
    setDetailModal({
      id: plan.id,
      title: `${plan.tierName} Package`,
      groupOrCategory: plan.groupTitle,
      imageHint: categoryId,
      imageUrl: plan.imageUrl || categoryImageFallback,
      priceLabel: `₹${plan.price.toLocaleString('en-IN')}`,
      priceNote: 'Fixed transparent package price',
      durationLabel: plan.durationLabel,
      materialLabel: 'All machines & eco chemicals included',
      taxLabel: '18% GST applicable at billing',
      included: plan.bullets,
      excluded: ['Heavy civil stain chipping or structural painting'],
      cancellationRule:
        policyMap.pol_deep_clean_12h ||
        'Free reschedule or cancel up to 12 hours before slot.',
      onAddToCart: () => onAddOrIncrementPlan(plan),
    });
  };

  const handleOpenServiceDetail = (srv: ServiceCatalogueRecord) => {
    const pricing = formatServicePricingSummary(srv);
    setDetailModal({
      id: srv.service_id,
      title: srv.service_name,
      groupOrCategory: categoryTitle,
      imageHint: srv.category_id,
      imageUrl: srv.image_url || categoryImageFallback,
      priceLabel: pricing.primaryLabel,
      priceNote: pricing.secondaryNote,
      durationLabel: formatDurationMinutes(srv.estimated_duration_minutes),
      materialLabel: formatMaterialRule(srv.material_charge_type),
      taxLabel: `${srv.tax_rate ?? 18}% GST applicable`,
      included: srv.included_items,
      excluded: srv.excluded_items.length ? srv.excluded_items : ['Spares billed separately upon resident approval'],
      cancellationRule:
        (srv.cancellation_policy_id && policyMap[srv.cancellation_policy_id]) ||
        'Free cancellation up to 2 hours prior to slot.',
      onAddToCart: () => onAddOrIncrementService?.(srv),
    });
  };

  const handleAddDomainServiceFallback = (srv: ServiceCatalogueRecord) => {
    if (onAddOrIncrementService) {
      onAddOrIncrementService(srv);
      return;
    }
    const price = srv.base_price && srv.base_price > 0 ? srv.base_price : srv.inspection_fee ?? 199;
    onAddOrIncrementPlan({
      id: srv.service_id,
      groupKey: srv.subcategory_id,
      groupTitle: srv.service_name,
      tierName: 'Express Visit',
      rating: srv.rating ?? 4.8,
      reviewsLabel: srv.reviews_label ?? '2K+',
      durationLabel: formatDurationMinutes(srv.estimated_duration_minutes),
      price,
      optionsCount: 1,
      bullets: srv.included_items,
      category: 'cleaning',
      etaMinutes: 30,
      imageUrl: srv.image_url || categoryImageFallback,
    });
  };

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] pb-24 text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4">
        {/* Clean Minimal Sticky Header */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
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
                {unitLabel} • Verified Specialists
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

        {/* Search + Dynamic Category Sub-Filter Chips */}
        <div className="px-4 flex flex-col gap-3">
          <div className="relative flex items-center h-11 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/90 dark:border-white/10 focus-within:border-[#04BB49] shadow-2xs transition-all">
            <div className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-white/5 flex items-center justify-center shrink-0 ml-2 mr-2.5">
              <SearchOrb3D size={15} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search services in ${categoryTitle}...`}
              className="w-full h-full pr-4 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-medium outline-none"
            />
          </div>

          {/* Synced Filter Bar: Cleaning Shows Property Tiers + Subcategories; All Other Categories Show Subcategories */}
          {isCleaningCategory ? (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedPropertyFilter('all');
                  setSelectedSubcategoryId('all');
                }}
                className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                  selectedPropertyFilter === 'all' && selectedSubcategoryId === 'all'
                    ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                    : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                All Cleaning
              </button>
              {CLEANING_PROPERTY_FILTERS.map((flt) => {
                const isSelected = selectedPropertyFilter === flt.id && selectedSubcategoryId === 'all';
                return (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubcategoryId('all');
                      setSelectedPropertyFilter((prev) => (prev === flt.id ? 'all' : flt.id));
                    }}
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
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={() => setSelectedSubcategoryId('all')}
                className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                  selectedSubcategoryId === 'all'
                    ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                    : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                All ({categoryServices.length})
              </button>
              {categorySubcategories.map((sub) => {
                const isSelected = selectedSubcategoryId === sub.subcategory_id;
                return (
                  <button
                    key={sub.subcategory_id}
                    type="button"
                    onClick={() =>
                      setSelectedSubcategoryId((prev) =>
                        prev === sub.subcategory_id ? 'all' : sub.subcategory_id
                      )
                    }
                    className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                        : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {sub.subcategory_name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Category-Matched Promo Banner */}
        {relevantCoupon && (
          <div className="px-4">
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/60 border border-[#04BB49]/30 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <PromoTicket3D size={20} />
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {relevantCoupon.discount_type === 'PERCENTAGE'
                    ? `${relevantCoupon.discount_value}% OFF`
                    : `Flat ₹${relevantCoupon.discount_value} OFF`}{' '}
                  • <span className="font-mono text-[#038334] dark:text-[#0ECD5A]">{relevantCoupon.coupon_code}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => onCopyPromo(relevantCoupon.coupon_code)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0F172A] text-[#038334] dark:text-[#0ECD5A] text-[11px] font-extrabold flex items-center gap-1 shrink-0 press-scale"
              >
                <Copy size={11} />
                <span>Copy</span>
              </button>
            </div>
          </div>
        )}

        {/* Synced Service Cards Feed */}
        <div className="px-4 flex flex-col gap-4">
          {/* Render Property Tier Packages ONLY when inside Home Cleaning */}
          {groupedCleaningPlans.map((group) => (
            <div key={group.groupTitle} className="flex flex-col gap-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
                {group.groupTitle}
              </h3>

              <div className="flex flex-col gap-3">
                {group.plans.map((plan) => {
                  const qty = cartItems.find((c) => c.id === plan.id)?.quantity ?? 0;
                  const PlanIcon3D = getServiceCategoryIcon3D(plan.category);
                  const photoSrc = plan.imageUrl || resolveServiceImageUrl('cat_cleaning');

                  return (
                    <div
                      key={plan.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <ServiceImageThumb
                            src={photoSrc}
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

                      <div className="space-y-1.5 pt-2.5 border-t border-slate-100 dark:border-white/5">
                        {plan.bullets.slice(0, 3).map((b) => (
                          <div key={b} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                            <Check size={13} className="text-[#04BB49] shrink-0 mt-0.5" strokeWidth={2.6} />
                            <span className="leading-snug">{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenCleaningDetail(plan)}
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
          ))}

          {/* Render Category-Specific Domain Services (For ALL 15 Categories + Move-in / Weekly Cleaning) */}
          {(!isCleaningCategory || selectedPropertyFilter === 'all') &&
            filteredDomainServices.map((srv) => {
              // Skip overlapping Essential Full Clean card when Furnished packages already display above
              if (isCleaningCategory && srv.service_id === 'srv_cl_2bhk' && groupedCleaningPlans.length > 0) {
                return null;
              }
              const qty = cartItems.find((c) => c.id === srv.service_id)?.quantity ?? 0;
              const pricing = formatServicePricingSummary(srv);
              const Icon3D = resolveCategoryIcon3D(categoryId);
              const photoSrc = srv.image_url || categoryImageFallback;
              const subcatName = categorySubcategories.find(
                (sc) => sc.subcategory_id === srv.subcategory_id
              )?.subcategory_name;

              return (
                <div
                  key={srv.service_id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <ServiceImageThumb
                        src={photoSrc}
                        alt={srv.service_name}
                        className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                        fallback={<Icon3D size={26} />}
                      />

                      <div className="min-w-0">
                        {subcatName && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#038334] dark:text-[#0ECD5A] block">
                            {subcatName}
                          </span>
                        )}
                        <h4 className="text-[14.5px] font-extrabold text-slate-900 dark:text-white leading-snug mt-0.5">
                          {srv.service_name}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex-wrap">
                          <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                            <Star size={11} className="fill-current" />
                            {srv.rating ?? 4.8}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={11} />
                            {formatDurationMinutes(srv.estimated_duration_minutes)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[15px] font-extrabold font-mono text-slate-900 dark:text-white block">
                        {pricing.primaryLabel}
                      </span>
                      <span className="text-[9.5px] font-semibold text-slate-500 dark:text-slate-400 block mt-0.5">
                        {pricing.secondaryNote}
                      </span>
                    </div>
                  </div>

                  {/* Description + Inclusions */}
                  <div className="space-y-1.5 pt-2.5 border-t border-slate-100 dark:border-white/5">
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {srv.service_description}
                    </p>
                    {srv.included_items.slice(0, 2).map((inc) => (
                      <div key={inc} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200">
                        <Check size={13} className="text-[#04BB49] shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Footer Row */}
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenServiceDetail(srv)}
                        className="text-xs font-bold text-[#038334] dark:text-[#0ECD5A] flex items-center gap-0.5"
                      >
                        <span>Scope &amp; policy</span>
                        <ChevronRight size={13} />
                      </button>
                      <span className="text-[10.5px] font-semibold text-slate-400 hidden sm:inline">
                        {formatMaterialRule(srv.material_charge_type)}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => handleAddDomainServiceFallback(srv)}
                        className="h-9 px-4 rounded-xl bg-slate-900 hover:bg-[#04BB49] dark:bg-[#04BB49] text-white font-bold text-xs transition-colors press-scale"
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="h-9 px-1.5 rounded-xl bg-[#04BB49] text-white font-bold text-xs flex items-center gap-2.5 shadow-xs">
                        <button
                          type="button"
                          onClick={() => onDecrementPlan(srv.service_id)}
                          className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                          aria-label={`Decrease ${srv.service_name}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-mono min-w-[12px] text-center">{qty}</span>
                        <button
                          type="button"
                          onClick={() => handleAddDomainServiceFallback(srv)}
                          className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                          aria-label={`Increase ${srv.service_name}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

          {/* Empty Search / Empty Category Guard */}
          {groupedCleaningPlans.length === 0 && filteredDomainServices.length === 0 && (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-center flex flex-col items-center gap-2">
              <SearchOrb3D size={32} />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                No matching services in {categoryTitle}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedPropertyFilter('all');
                  setSelectedSubcategoryId('all');
                }}
                className="mt-1 px-4 py-2 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-xs font-bold press-scale"
              >
                Show All Services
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

      {/* Full Section 3 Scope, Exclusions, Material & Cancellation Policy Bottom Sheet */}
      {detailModal && (
        <PhoneBottomSheet onClose={() => setDetailModal(null)}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10.5px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider block">
                {detailModal.groupOrCategory}
              </span>
              <h4 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                {detailModal.title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setDetailModal(null)}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 flex items-center justify-center shrink-0"
              aria-label="Close Details"
            >
              <X size={15} />
            </button>
          </div>

          <ServiceImageThumb
            src={detailModal.imageUrl}
            hint={detailModal.imageHint}
            alt={detailModal.title}
            className="w-full aspect-[16/9] rounded-2xl bg-slate-100 dark:bg-white/5 overflow-hidden"
          />

          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
              What&apos;s Included
            </span>
            {detailModal.included.map((b) => (
              <div
                key={b}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
              >
                <Check size={14} className="text-[#04BB49] shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
              What&apos;s Not Included
            </span>
            {detailModal.excluded.map((ex) => (
              <div
                key={ex}
                className="px-2.5 py-2 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <Ban size={13} className="text-crimson-500 shrink-0" />
                <span>{ex}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex flex-col gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold flex items-center gap-1">
                <Package size={12} className="text-[#04BB49]" /> Material Rule:
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{detailModal.materialLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Pricing Type:</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {detailModal.priceLabel} ({detailModal.priceNote})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold">Duration &amp; Tax:</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {detailModal.durationLabel} • {detailModal.taxLabel}
              </span>
            </div>
            <div className="flex items-start gap-1.5 pt-1.5 border-t border-slate-200/60 dark:border-white/10 text-slate-500 dark:text-slate-400">
              <ShieldAlert size={13} className="shrink-0 mt-0.5 text-amber-500" />
              <span>{detailModal.cancellationRule}</span>
            </div>
          </div>

          <Button
            size="lg"
            onClick={() => {
              detailModal.onAddToCart();
              setDetailModal(null);
            }}
          >
            Add to Cart • {detailModal.priceLabel}
          </Button>
        </PhoneBottomSheet>
      )}
    </div>
  );
};
