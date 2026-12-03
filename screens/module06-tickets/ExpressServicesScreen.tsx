import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import { ExpressToolbox3D } from '../../components/3d/Vector3DElements';
import {
  CleaningSparkle3D,
  MeterRecharge3D,
  PlumbingWrench3D,
  PrivacyShield3D,
  SearchOrb3D,
  TicketSla3D,
} from '../../components/3d/Module3DIcons';
import {
  CartBasket3D,
  GeyserHeater3D,
  PromoTicket3D,
  VipCrown3D,
} from './home-services/HomeServices3DIcons';
import {
  INITIAL_BOOKINGS,
  INITIAL_CART_ITEMS,
  HOME_CLEANING_SUBCATEGORIES,
  INSTANT_EXPERT_OPTIONS,
  getServiceCategoryIcon3D,
  type CartServiceItem,
  type PackageTierPlan,
  type ServiceBookingRecord,
  type SubCategoryOption,
} from './home-services/homeServicesData';
import { ServiceSubCategorySheet } from './home-services/ServiceSubCategorySheet';
import { ServiceCatalogView } from './home-services/ServiceCatalogView';
import { ServiceCartView } from './home-services/ServiceCartView';
import { ServiceBookingsView } from './home-services/ServiceBookingsView';
import {
  HomeServicesProvider,
  useOptionalHomeServices,
} from './home-services/HomeServicesContext';
import {
  formatServicePricingSummary,
  resolveCategoryIcon3D,
} from './home-services/serviceEngine';
import type {
  ServiceActorRole,
  ServiceCatalogueRecord,
  ServiceCategoryRecord,
} from './home-services/schema';

export interface ExpressServiceItem {
  id: string;
  title: string;
  category: 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning';
  price: number;
  etaMinutes: number;
  rating: number;
  jobsCompleted: number;
  description: string;
}

export const EXPRESS_CATALOG: ExpressServiceItem[] = [
  {
    id: 'srv_01',
    title: 'Tap Leakage & Flush Valve Repair',
    category: 'plumbing',
    price: 149,
    etaMinutes: 15,
    rating: 4.9,
    jobsCompleted: 342,
    description: 'Fix dripping faucets, washers, internal flush leaks, and mixer valves.',
  },
  {
    id: 'srv_02',
    title: 'Switchboard / Ceiling Fan Repair',
    category: 'electrical',
    price: 199,
    etaMinutes: 15,
    rating: 4.8,
    jobsCompleted: 420,
    description: 'Capacitor replacement, socket sparking fix, fan regulator, and MCB tripping.',
  },
  {
    id: 'srv_03',
    title: 'Door Lock & Handle Replacement',
    category: 'carpentry',
    price: 299,
    etaMinutes: 20,
    rating: 4.9,
    jobsCompleted: 184,
    description: 'Mortise lock fitting, balcony sliding door alignment, and hinge greasing.',
  },
  {
    id: 'srv_04',
    title: 'Kitchen Sink Drain De-clogging',
    category: 'plumbing',
    price: 249,
    etaMinutes: 15,
    rating: 4.7,
    jobsCompleted: 295,
    description: 'Manual snake cleaning of waste pipe, grease trap cleaning, and odor removal.',
  },
  {
    id: 'srv_05',
    title: 'RO Water Purifier Filter Check',
    category: 'appliance',
    price: 349,
    etaMinutes: 30,
    rating: 4.8,
    jobsCompleted: 210,
    description: 'TDS level calibration, sediment filter change, booster pump inspection.',
  },
  {
    id: 'srv_06',
    title: 'Balcony Mesh & Pigeon Netting Fix',
    category: 'cleaning',
    price: 499,
    etaMinutes: 45,
    rating: 4.9,
    jobsCompleted: 98,
    description: 'Nylon net tightening, hook re-securing, and bird repellent installation.',
  },
];

interface ExpressServicesScreenProps {
  onBack: () => void;
  onSelectService: (service: ExpressServiceItem) => void;
  unitLabel?: string;
  cartItems?: CartServiceItem[];
  onCartChange?: (items: CartServiceItem[]) => void;
  bookings?: ServiceBookingRecord[];
  onCheckoutCart?: (items: CartServiceItem[], promoCode?: string) => void;
  onOpenFlatSwitcher?: () => void;
  onOpenHelpdesk?: () => void;
  onOpenGateHub?: () => void;
}

const ROLE_TABS: { id: ServiceActorRole; label: string }[] = [
  { id: 'RESIDENT', label: 'Resident' },
  { id: 'PROVIDER', label: 'Provider' },
  { id: 'ADMIN', label: 'Admin' },
  { id: 'SECURITY', label: 'Gate' },
];

function mapDomainCategoryToExpress(
  catId: string
): 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning' {
  if (catId.includes('plumb') || catId.includes('instant')) return 'plumbing';
  if (catId.includes('elect')) return 'electrical';
  if (catId.includes('carp') || catId.includes('improve') || catId.includes('pack')) return 'carpentry';
  if (catId.includes('ac') || catId.includes('app')) return 'appliance';
  return 'cleaning';
}

const ExpressServicesDiscoveryContent: React.FC<ExpressServicesScreenProps> = ({
  onBack,
  onSelectService,
  unitLabel = 'Tower 2 - Flat 1204',
  cartItems: externalCart,
  onCartChange,
  bookings = INITIAL_BOOKINGS,
  onCheckoutCart,
  onOpenFlatSwitcher,
  onOpenHelpdesk,
  onOpenGateHub,
}) => {
  const ctx = useOptionalHomeServices();
  if (!ctx) return null;

  const {
    actorRole,
    setActorRole,
    activeSocietyId,
    residentProfile,
    activeSocietyCategories,
    subcategories,
    services,
    bookings: storeBookings,
    coupons,
    gateVisits,
    unreadNotificationCount,
    notifications,
    markNotificationRead,
  } = ctx;

  const [internalCart, setInternalCart] = useState<CartServiceItem[]>(INITIAL_CART_ITEMS);
  const cartItems = externalCart ?? internalCart;

  const setCartItems = (
    updater: CartServiceItem[] | ((prev: CartServiceItem[]) => CartServiceItem[])
  ) => {
    const next = typeof updater === 'function' ? updater(cartItems) : updater;
    if (onCartChange) onCartChange(next);
    else setInternalCart(next);
  };

  const [activeView, setActiveView] = useState<'hub' | 'catalog' | 'cart' | 'bookings'>('hub');
  const [activeSheet, setActiveSheet] = useState<'instant' | 'cleaning' | null>(null);
  const [catalogConfig, setCatalogConfig] = useState<{ title: string; propertyFilter: string }>({
    title: 'Full House Cleaning',
    propertyFilter: 'all',
  });
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [showAlertsBanner, setShowAlertsBanner] = useState<boolean>(false);
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  // Separate main 12 categories from operator optional groups per Spec Section 2.1
  const mainCategories = useMemo(
    () => activeSocietyCategories.filter((c) => !c.is_operator_group),
    [activeSocietyCategories]
  );
  const operatorGroups = useMemo(
    () => activeSocietyCategories.filter((c) => c.is_operator_group),
    [activeSocietyCategories]
  );

  const societyServices = useMemo(
    () =>
      services.filter(
        (srv) => srv.is_active && srv.service_area_ids.includes(activeSocietyId)
      ),
    [services, activeSocietyId]
  );

  // Lookup lowest price in each category for transparent "Starts ₹X" display
  const minPriceByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    societyServices.forEach((s) => {
      const candidate = s.base_price && s.base_price > 0 ? s.base_price : s.inspection_fee ?? 0;
      if (candidate > 0 && (map[s.category_id] === undefined || candidate < map[s.category_id])) {
        map[s.category_id] = candidate;
      }
    });
    return map;
  }, [societyServices]);

  const subcategoryCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    subcategories.forEach((sc) => {
      if (sc.is_active) {
        counts[sc.category_id] = (counts[sc.category_id] ?? 0) + 1;
      }
    });
    return counts;
  }, [subcategories]);

  const activeCoupons = useMemo(
    () =>
      coupons.filter(
        (c) =>
          c.offer_status === 'ACTIVE' &&
          (!c.society_ids || c.society_ids.includes(activeSocietyId))
      ),
    [coupons, activeSocietyId]
  );

  const activeOngoingBooking = useMemo(
    () =>
      storeBookings.find(
        (b) =>
          !['COMPLETED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN', 'CANCELLED_BY_PROVIDER'].includes(
            b.booking_status
          )
      ),
    [storeBookings]
  );

  // Unified search across Categories, Subcategories & Bookable Services (Section 17)
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatchedServices = useMemo(() => {
    if (!trimmedQuery) return [];
    const matchedSubIds = new Set(
      subcategories
        .filter((sc) => sc.subcategory_name.toLowerCase().includes(trimmedQuery))
        .map((sc) => sc.subcategory_id)
    );
    const matchedCatIds = new Set(
      activeSocietyCategories
        .filter((c) => c.category_name.toLowerCase().includes(trimmedQuery))
        .map((c) => c.category_id)
    );

    return societyServices.filter(
      (srv) =>
        srv.service_name.toLowerCase().includes(trimmedQuery) ||
        srv.service_description.toLowerCase().includes(trimmedQuery) ||
        matchedSubIds.has(srv.subcategory_id) ||
        matchedCatIds.has(srv.category_id)
    );
  }, [trimmedQuery, subcategories, activeSocietyCategories, societyServices]);

  const handleCopyPromo = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setAppliedPromo(code);
    showToast(`Coupon ${code} copied & queued for checkout`);
  };

  const handleSimulateSync = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast(`Synced ${activeSocietyCategories.length} categories for ${residentProfile.society_name}`);
    }, 550);
  };

  const handleSelectDomainService = (srv: ServiceCatalogueRecord) => {
    onSelectService({
      id: srv.service_id,
      title: srv.service_name,
      category: mapDomainCategoryToExpress(srv.category_id),
      price: srv.base_price && srv.base_price > 0 ? srv.base_price : srv.inspection_fee ?? 199,
      etaMinutes: srv.category_id === 'grp_instant' ? 15 : Math.min(45, srv.estimated_duration_minutes ?? 30),
      rating: srv.rating ?? 4.8,
      jobsCompleted: 210,
      description: srv.service_description,
    });
  };

  const handleAddOrIncrementPlan = (plan: PackageTierPlan) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === plan.id);
      if (existing) {
        return prev.map((item) =>
          item.id === plan.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: plan.id,
          title: `${plan.groupTitle} (${plan.tierName})`,
          subtitle: plan.durationLabel,
          category: plan.category,
          price: plan.price,
          quantity: 1,
          bullets: plan.bullets.slice(0, 2),
        },
      ];
    });
    showToast(`Added ${plan.tierName} plan to My Cart`);
  };

  const handleDecrementPlan = (planId: string) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === planId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleAddSubOptionToCartOrCatalog = (opt: SubCategoryOption) => {
    setActiveSheet(null);
    if (opt.targetCategoryId === 'home_cleaning') {
      setCatalogConfig({
        title: opt.title,
        propertyFilter: opt.defaultSubFilter || 'all',
      });
      setActiveView('catalog');
      return;
    }

    const cartId = `cart_${opt.id}`;
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === cartId);
      if (exists) return prev;
      return [
        ...prev,
        {
          id: cartId,
          title: `${opt.title} Service`,
          subtitle: `${opt.etaMinutes || 15}-min doorstep arrival`,
          category:
            opt.id.includes('elec')
              ? 'electrical'
              : opt.id.includes('carp')
              ? 'carpentry'
              : opt.id.includes('app') || opt.id.includes('ac')
              ? 'appliance'
              : 'plumbing',
          price: opt.quickPrice ?? 149,
          quantity: 1,
          bullets: [opt.summaryText || `Book ${opt.title} specialist`, '30-day rework warranty included'],
          Icon3D: opt.Icon3D,
        },
      ];
    });
    showToast(`Added ${opt.title} to My Cart`);
    setActiveView('cart');
  };

  const handleCategoryCardTap = (cat: ServiceCategoryRecord) => {
    if (cat.category_id === 'cat_cleaning') {
      setActiveSheet('cleaning');
      return;
    }
    if (cat.category_id === 'grp_instant') {
      setActiveSheet('instant');
      return;
    }
    setCatalogConfig({ title: cat.category_name, propertyFilter: 'all' });
    setActiveView('catalog');
  };

  const handleTriggerCheckout = (checkoutItems: CartServiceItem[]) => {
    if (onCheckoutCart) {
      onCheckoutCart(checkoutItems, appliedPromo || undefined);
      return;
    }
    const first = checkoutItems[0];
    if (first) {
      onSelectService({
        id: first.id,
        title:
          checkoutItems.length > 1
            ? `${first.title} + ${checkoutItems.length - 1} more`
            : first.title,
        category: first.category,
        price: checkoutItems.reduce((s, i) => s + i.price * i.quantity, 0),
        etaMinutes: 15,
        rating: 4.9,
        jobsCompleted: 320,
        description: first.bullets[0] || first.subtitle,
      });
    }
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  if (activeView === 'catalog') {
    return (
      <ServiceCatalogView
        categoryTitle={catalogConfig.title}
        initialPropertyFilter={catalogConfig.propertyFilter}
        unitLabel={residentProfile.flat_number || unitLabel}
        cartItems={cartItems}
        onBack={() => setActiveView('hub')}
        onOpenCart={() => setActiveView('cart')}
        onAddOrIncrementPlan={handleAddOrIncrementPlan}
        onDecrementPlan={handleDecrementPlan}
        onCopyPromo={handleCopyPromo}
      />
    );
  }

  if (activeView === 'cart') {
    return (
      <ServiceCartView
        items={cartItems}
        onBack={() => setActiveView('hub')}
        onRemoveItem={(id) => {
          setCartItems((prev) => prev.filter((item) => item.id !== id));
          showToast('Removed service from cart');
        }}
        onUpdateQty={(id, delta) => {
          setCartItems((prev) =>
            prev.map((item) =>
              item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
            )
          );
        }}
        onUpdateCustomNote={(id, note) => {
          setCartItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, customNote: note } : item))
          );
          showToast('Saved service customisation');
        }}
        onCheckoutItemOrCart={handleTriggerCheckout}
      />
    );
  }

  if (activeView === 'bookings') {
    return (
      <ServiceBookingsView
        bookings={bookings}
        onBack={() => setActiveView('hub')}
        onBrowseServices={() => setActiveView('hub')}
      />
    );
  }

  const filteredExpress = EXPRESS_CATALOG.filter((s) => {
    const matchesCat = activeFilter === 'all' || s.category === activeFilter;
    const matchesQuery =
      !trimmedQuery ||
      s.title.toLowerCase().includes(trimmedQuery) ||
      s.description.toLowerCase().includes(trimmedQuery);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-24 text-left animate-in fade-in duration-200 relative">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 w-[340px] max-w-[90vw] z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-slate-700 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top duration-200">
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
          <span className="flex-1 text-[11px] leading-tight">{toastMsg}</span>
        </div>
      )}

      <div className="flex flex-col gap-3.5">
        {/* 1. Sticky Glass Header: Flat Selector + Title + Alerts + Cart */}
        <div className="px-4 pt-2.5 pb-2.5 glass-dock sticky top-0 z-30 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <button
                type="button"
                onClick={onBack}
                className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
                aria-label="Back"
              >
                <ArrowLeft size={17} strokeWidth={2.4} />
              </button>

              <button
                type="button"
                onClick={onOpenFlatSwitcher}
                disabled={!onOpenFlatSwitcher}
                className="min-w-0 flex-1 text-left group"
              >
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#04BB49] animate-pulse shrink-0" />
                  <span className="text-[10px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider truncate">
                    {residentProfile.flat_number} • {residentProfile.society_name}
                  </span>
                  {onOpenFlatSwitcher && (
                    <ChevronDown size={11} className="text-slate-400 shrink-0" />
                  )}
                </div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight truncate leading-tight">
                  Home Services
                </h2>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowAlertsBanner((prev) => !prev)}
                className="relative w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale"
                aria-label="Service Notifications"
              >
                <Bell size={16} />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-crimson-600 text-white text-[9px] font-extrabold flex items-center justify-center">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveView('cart')}
                className="h-9 px-2.5 rounded-xl glass-pill flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white press-scale"
              >
                <CartBasket3D size={16} />
                {totalCartCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#04BB49] text-white text-[10px] font-extrabold leading-none">
                    {totalCartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Domain Boundary Switch (Paid Home Services vs Society Helpdesk) & Compact Role Bar */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100/90 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10">
              <span className="px-2.5 py-1 rounded-lg bg-[#04BB49] text-white text-[10px] font-extrabold tracking-tight">
                Paid Flat Services
              </span>
              {onOpenHelpdesk && (
                <button
                  type="button"
                  onClick={onOpenHelpdesk}
                  className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Society Helpdesk ↗
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleSimulateSync}
              className="w-7 h-7 rounded-lg glass-pill flex items-center justify-center text-slate-500 hover:text-slate-800 dark:text-slate-400 press-scale"
              title="Refresh Society Catalogue"
              aria-label="Refresh Society Catalogue"
            >
              <RefreshCw size={12} className={isRefreshing ? 'animate-spin text-[#04BB49]' : ''} />
            </button>
          </div>
        </div>

        {/* Notifications Quick Drawer (Section 16 preview) */}
        {showAlertsBanner && (
          <div className="px-4 animate-in slide-in-from-top duration-200">
            <div className="p-3.5 rounded-2xl glass-card border border-cobalt-500/30 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-cobalt-600 dark:text-cobalt-400">
                  Service Alerts ({notifications.filter((n) => n.recipient_role === actorRole).length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowAlertsBanner(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={14} />
                </button>
              </div>
              {notifications
                .filter((n) => n.recipient_role === actorRole)
                .slice(0, 3)
                .map((evt) => (
                  <button
                    key={evt.event_id}
                    type="button"
                    onClick={() => markNotificationRead(evt.event_id)}
                    className={`p-2.5 rounded-xl text-left border transition-colors ${
                      evt.read_at
                        ? 'bg-slate-50/70 dark:bg-white/5 border-slate-200/50 dark:border-white/5 opacity-75'
                        : 'bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/60 border-[#04BB49]/30'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-slate-900 dark:text-white block">
                      {evt.title}
                    </span>
                    <span className="text-[10.5px] text-slate-500 dark:text-slate-300 block mt-0.5">
                      {evt.message}
                    </span>
                  </button>
                ))}
            </div>
          </div>
        )}

        {/* Compact Multi-Role Workspace Bar (Section 17, 18, 19, 22) */}
        <div className="px-4">
          <div className="p-1 rounded-2xl glass-card grid grid-cols-4 gap-1">
            {ROLE_TABS.map((tab) => {
              const active = actorRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActorRole(tab.id)}
                  className={`py-1.5 rounded-xl text-[10.5px] font-extrabold transition-all press-scale ${
                    active
                      ? 'bg-slate-900 dark:bg-[#04BB49] text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Role Preview Panels for Provider / Admin / Security (Full screens built in Flows 7–9) */}
        {actorRole !== 'RESIDENT' && (
          <div className="px-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-3xl glass-card-elevated border border-[#04BB49]/35 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#038334] dark:text-[#0ECD5A] block">
                    {actorRole} WORKSPACE PREVIEW
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {actorRole === 'PROVIDER' && 'Technician Assigned Jobs & Quote Desk'}
                    {actorRole === 'ADMIN' && 'Operations, Catalogue & Dispatch Console'}
                    {actorRole === 'SECURITY' && 'Gate Guard Service-Visit Verification'}
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-[#04BB49]/30 text-[10px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A]">
                  {actorRole === 'PROVIDER' && `${storeBookings.length} Jobs`}
                  {actorRole === 'ADMIN' && `${activeSocietyCategories.length}/15 Active`}
                  {actorRole === 'SECURITY' && `${gateVisits.length} Visits`}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {actorRole === 'PROVIDER' &&
                  'Role-isolated provider view ready on shared store (accept/reject jobs, travel check-in, itemised quote builder, completion photos). Full interactive screen arrives in Flow 7.'}
                {actorRole === 'ADMIN' &&
                  'Catalogue CRUD, society availability toggles, provider verification, manual assignment & KPIs backed by AdminAuditLog. Full interactive console arrives in Flow 9.'}
                {actorRole === 'SECURITY' &&
                  'Enforces explicit Guard verification before technician entry (no auto-approve on booking alone). Synced with Module 03 Gate Pass in Flow 8.'}
              </p>

              <div className="flex items-center gap-2">
                {actorRole === 'SECURITY' && onOpenGateHub && (
                  <button
                    type="button"
                    onClick={onOpenGateHub}
                    className="px-3 py-2 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-bold press-scale"
                  >
                    Open Gate Overview ↗
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActorRole('RESIDENT')}
                  className="px-3 py-2 rounded-xl glass-pill text-xs font-bold text-slate-700 dark:text-slate-200 press-scale"
                >
                  Return to Resident View
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section 4 Validation: Provisional Flat Notice */}
        {residentProfile.flat_status === 'provisional' && (
          <div className="px-4">
            <div className="p-3 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-300/70 dark:border-amber-700/40 flex items-start gap-2.5">
              <AlertTriangle size={16} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <span className="text-xs font-extrabold text-amber-900 dark:text-amber-200 block">
                  Provisional Flat Selected ({residentProfile.flat_number})
                </span>
                <p className="text-[11px] text-amber-800/90 dark:text-amber-300/90 mt-0.5 leading-snug">
                  You can browse catalogue & rates here. Switch to a verified flat via the unit bar above to confirm paid bookings.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Active Ongoing Service Live Status Banner (Pulled from Unified Bookings Store) */}
        {activeOngoingBooking && (
          <div className="px-4">
            <div className="p-3.5 rounded-2xl glass-card-elevated border border-amber-400/50 dark:border-amber-500/30 flex items-center justify-between gap-2.5 shadow-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300/60 flex items-center justify-center shrink-0">
                  <Wrench size={18} className="text-amber-600 dark:text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9.5px] font-mono font-extrabold text-amber-700 dark:text-amber-300 uppercase">
                      #{activeOngoingBooking.booking_reference}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 text-[9px] font-extrabold">
                      {activeOngoingBooking.booking_status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate mt-0.5">
                    {activeOngoingBooking.service_name}
                  </h4>
                  <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block truncate">
                    {activeOngoingBooking.preferred_date} • {activeOngoingBooking.preferred_slot_label}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('bookings')}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-[10.5px] font-bold shrink-0 press-scale"
              >
                Track
              </button>
            </div>
          </div>
        )}

        {/* 2. Society Verified Guarantee Card */}
        <div className="px-4">
          <div className="p-4 rounded-3xl glass-card-elevated flex flex-col gap-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#04BB49] via-[#0ECD5A] to-amber-400 opacity-85" />
            <div className="absolute -top-8 -right-8 w-28 h-28 bg-[#04BB49]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between gap-2 pt-0.5 relative z-10">
              <span className="text-[10.5px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1.5 whitespace-nowrap">
                <CleaningSparkle3D size={15} />
                <span>Society Verified Crew</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] font-mono text-[10.5px] font-extrabold whitespace-nowrap shrink-0 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#04BB49] animate-pulse shrink-0" />
                <span>~15m Express</span>
              </span>
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 shadow-2xs">
                <GeyserHeater3D size={46} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                  Trusted Private-Flat Services
                </h3>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  Transparent estimates, verified gate check-in &amp; 30-day rework warranty for{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {residentProfile.society_name}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200/70 dark:border-white/10 relative z-10">
              {[
                { label: 'Police Vetted', Icon3D: PrivacyShield3D },
                { label: 'Quote Approval', Icon3D: MeterRecharge3D },
                { label: '30d Warranty', Icon3D: TicketSla3D },
              ].map(({ label, Icon3D }) => (
                <div
                  key={label}
                  className="px-2 py-1.5 rounded-xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 flex items-center justify-center gap-1.5"
                >
                  <Icon3D size={14} />
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Unified Search Across Categories, Subcategories & Bookable Services */}
        <div className="px-4">
          <div className="relative flex items-center h-[50px] rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900/90 focus-within:bg-white dark:focus-within:bg-obsidian-900 focus-within:border-cobalt-600 focus-within:ring-4 focus-within:ring-cobalt-500/15 shadow-2xs transition-all">
            <div className="w-8 h-8 rounded-xl bg-white dark:bg-obsidian-800 border border-slate-200/90 dark:border-obsidian-700 shadow-2xs flex items-center justify-center shrink-0 ml-2 mr-2.5 pointer-events-none">
              <SearchOrb3D size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cleaning, AC, pest control, rental..."
              className="w-full h-full pr-9 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-semibold outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="w-7 h-7 mr-2 rounded-lg bg-slate-200/70 dark:bg-obsidian-800 flex items-center justify-center text-slate-500"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Live Search Matches Panel OR Full Catalogue Grid */}
        {trimmedQuery ? (
          <div className="px-4 flex flex-col gap-2.5 animate-in fade-in duration-150">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Search Results ({searchMatchedServices.length})
            </span>

            {searchMatchedServices.length > 0 ? (
              searchMatchedServices.map((srv) => {
                const Icon3D = resolveCategoryIcon3D(
                  activeSocietyCategories.find((c) => c.category_id === srv.category_id)
                    ?.category_icon_key
                );
                const priceSummary = formatServicePricingSummary(srv);
                return (
                  <div
                    key={srv.service_id}
                    onClick={() => handleSelectDomainService(srv)}
                    className="p-3.5 rounded-2xl glass-card hover:border-[#04BB49]/60 cursor-pointer flex items-center justify-between gap-3 press-scale"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0">
                        <Icon3D size={24} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {srv.service_name}
                        </h4>
                        <p className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {srv.service_description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-extrabold text-slate-900 dark:text-white block">
                        {priceSummary.primaryLabel}
                      </span>
                      <span className="text-[9.5px] text-emerald-600 dark:text-emerald-400 font-semibold block">
                        {priceSummary.secondaryNote}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-6 rounded-3xl glass-card text-center flex flex-col items-center gap-2">
                <SearchOrb3D size={32} />
                <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  No services matching &ldquo;{searchQuery}&rdquo;
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Unavailable in {residentProfile.society_name} or try a different keyword.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-1 px-3 py-1.5 rounded-xl bg-cobalt-600 text-white text-xs font-bold press-scale"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        ) : isRefreshing ? (
          /* Functional Loading Skeleton State (Section 24 #9) */
          <div className="px-4 grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[104px] rounded-2xl glass-card animate-pulse bg-slate-200/60 dark:bg-obsidian-800/60"
              />
            ))}
          </div>
        ) : (
          <>
            {/* 4. All Enabled Society Main Categories Grid (Up to 12 Categories - Section 2.1) */}
            <div className="px-4 flex flex-col gap-2">
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Building2 size={12} className="text-[#04BB49]" />
                  <span>All Service Categories ({mainCategories.length})</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {residentProfile.society_name.split(' ')[0]}
                </span>
              </div>

              {mainCategories.length > 0 ? (
                <div className="grid grid-cols-4 gap-2">
                  {mainCategories.map((cat) => {
                    const Icon3D = resolveCategoryIcon3D(cat.category_icon_key);
                    const minPrice = minPriceByCategory[cat.category_id];
                    const subCount = subcategoryCountByCategory[cat.category_id] ?? 0;

                    return (
                      <button
                        key={cat.category_id}
                        type="button"
                        onClick={() => handleCategoryCardTap(cat)}
                        className="p-2 rounded-2xl glass-card hover:border-[#04BB49]/60 flex flex-col items-center justify-between gap-1 text-center transition-all press-scale relative min-h-[106px]"
                      >
                        {cat.promo_badge ? (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[8px] font-extrabold leading-none whitespace-nowrap">
                            {cat.promo_badge}
                          </span>
                        ) : (
                          <span className="text-[8px] font-bold text-slate-400 leading-none">
                            {subCount} types
                          </span>
                        )}

                        <div className="w-10 h-10 rounded-xl bg-slate-50/80 dark:bg-obsidian-850 border border-slate-200/60 dark:border-white/10 flex items-center justify-center">
                          <Icon3D size={25} />
                        </div>

                        <div className="w-full">
                          <span className="text-[9.8px] font-bold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2 block">
                            {cat.category_name}
                          </span>
                          {minPrice ? (
                            <span className="text-[8.5px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 block mt-0.5">
                              Starts ₹{minPrice}
                            </span>
                          ) : (
                            <span className="text-[8.5px] font-semibold text-cobalt-600 dark:text-cobalt-400 block mt-0.5">
                              Get Quote
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Empty / Society Unavailable State (Section 24 #9) */
                <div className="p-5 rounded-3xl glass-card text-center flex flex-col items-center gap-2">
                  <ShieldCheck size={28} className="text-slate-400" />
                  <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                    Services Not Enabled for This Society
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    The society operator has paused catalogue categories here.
                  </p>
                </div>
              )}
            </div>

            {/* 5. Operator Special Groups (Instant 15m, Rental & Legal, Festival Prep) */}
            {operatorGroups.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="px-4 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Sparkles size={12} className="text-amber-500" />
                    <span>Society Special Packs</span>
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">
                    Operator Curated
                  </span>
                </div>

                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar px-4 py-0.5">
                  {operatorGroups.map((grp) => {
                    const Icon3D = resolveCategoryIcon3D(grp.category_icon_key);
                    return (
                      <button
                        key={grp.category_id}
                        type="button"
                        onClick={() => handleCategoryCardTap(grp)}
                        className="min-w-[164px] p-3 rounded-2xl glass-card hover:border-[#04BB49]/50 flex items-center gap-2.5 text-left shrink-0 press-scale"
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0">
                          <Icon3D size={24} />
                        </div>
                        <div className="min-w-0">
                          {grp.promo_badge && (
                            <span className="text-[9px] font-extrabold text-[#038334] dark:text-[#0ECD5A] block">
                              {grp.promo_badge}
                            </span>
                          )}
                          <span className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight block truncate">
                            {grp.category_name}
                          </span>
                          <span className="text-[9.5px] text-slate-500 dark:text-slate-400 block truncate">
                            {minPriceByCategory[grp.category_id]
                              ? `Starts ₹${minPriceByCategory[grp.category_id]}`
                              : 'Operator pack'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. Offers & Coupons Carousel (Section 13) */}
            <div className="flex flex-col gap-2">
              <div className="px-4 flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Offers &amp; Coupons
                </span>
                <span className="text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Tap code to apply
                </span>
              </div>

              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar px-4 py-0.5">
                {activeCoupons.map((coupon) => (
                  <div
                    key={coupon.offer_id}
                    onClick={() => handleCopyPromo(coupon.coupon_code)}
                    className="min-w-[244px] p-3.5 rounded-2xl glass-card hover:border-[#04BB49]/50 cursor-pointer flex items-center justify-between gap-3 shrink-0 transition-all press-scale"
                  >
                    <div className="min-w-0">
                      <span className="text-[9.5px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider block truncate">
                        {coupon.offer_name}
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight mt-0.5">
                        {coupon.description}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] font-mono text-[10px] font-bold">
                          <Copy size={10} />
                          <span>{coupon.coupon_code}</span>
                        </span>
                        <span className="text-[9.5px] text-slate-400 font-semibold">
                          Min ₹{coupon.minimum_order_value}
                        </span>
                      </div>
                    </div>
                    <PromoTicket3D size={32} />
                  </div>
                ))}
              </div>
            </div>

            {/* 7. In the Spotlight: VIP Pass + Pending Cart Resume */}
            <div className="px-4 flex flex-col gap-2.5">
              <div
                onClick={() => handleCopyPromo('SOCIETY15')}
                className="p-3.5 rounded-2xl bg-gradient-to-r from-obsidian-900 via-obsidian-950 to-slate-900 text-white border border-amber-500/30 flex items-center justify-between gap-3 cursor-pointer press-scale shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <VipCrown3D size={34} />
                  <div className="min-w-0">
                    <span className="text-[9.5px] font-extrabold uppercase tracking-widest text-amber-400 block">
                      Resident VIP Privilege
                    </span>
                    <h4 className="text-xs font-extrabold text-white leading-tight truncate">
                      Use SOCIETY15 for 15% off up to ₹500
                    </h4>
                    <span className="text-[10.5px] text-slate-300 font-mono block mt-0.5">
                      Verified {residentProfile.society_name} units
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-amber-400 shrink-0" />
              </div>

              {cartItems.length > 0 && (
                <div className="p-3 rounded-2xl glass-card border border-[#04BB49]/30 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center shrink-0">
                      <ExpressToolbox3D size={24} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white block truncate">
                        Complete your booking
                      </span>
                      <span className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate block">
                        {cartItems[0].title}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTriggerCheckout(cartItems)}
                    className="px-3 py-1.5 rounded-xl bg-[#04BB49] hover:bg-[#03963B] text-white text-[11px] font-bold shrink-0 press-scale"
                  >
                    Add time slot
                  </button>
                </div>
              )}
            </div>

            {/* 8. 15m Quick Rate Card */}
            <div className="px-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  15m Quick Rate Card
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogConfig({ title: 'Full House Cleaning', propertyFilter: 'all' });
                    setActiveView('catalog');
                  }}
                  className="text-[11px] font-bold text-cobalt-600 dark:text-cobalt-400 hover:underline flex items-center gap-0.5"
                >
                  <span>Browse Packages</span>
                  <ChevronRight size={12} />
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'plumbing', label: 'Plumbing' },
                  { id: 'electrical', label: 'Electrical' },
                  { id: 'carpentry', label: 'Carpentry' },
                  { id: 'appliance', label: 'Appliances' },
                  { id: 'cleaning', label: 'Cleaning' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveFilter(c.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all press-scale ${
                      activeFilter === c.id
                        ? 'bg-cobalt-600 text-white shadow-sm'
                        : 'glass-pill text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                {filteredExpress.map((service) => {
                  const ServiceIcon = getServiceCategoryIcon3D(service.category);
                  return (
                    <div
                      key={service.id}
                      onClick={() => onSelectService(service)}
                      className="p-3.5 rounded-3xl glass-card hover:border-cobalt-500/60 transition-all cursor-pointer flex flex-col gap-2.5 press-scale shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 shadow-2xs flex items-center justify-center shrink-0 mt-0.5">
                            <ServiceIcon size={24} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                              {service.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                              {service.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white block">
                            ₹{service.price}
                          </span>
                          <span className="text-[9.5px] text-slate-500 dark:text-slate-400">
                            starts from
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2.5 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <Clock size={11} />
                            <span>~{service.etaMinutes}m</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-amber-500 font-bold">
                            <Star size={11} className="fill-current" />
                            <span>{service.rating}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectService(service);
                          }}
                          className="px-3 py-1 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm press-scale"
                        >
                          <span>Book</span>
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Sub-Navigation Dock inside Services Module */}
      <div className="sticky bottom-0 left-0 right-0 z-30 mt-4 px-3 py-2 glass-dock border-t border-slate-200/80 dark:border-white/10 grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => setActiveView('hub')}
          className="py-2 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 flex items-center justify-center gap-1.5 text-[11px] font-extrabold press-scale"
        >
          <PlumbingWrench3D size={15} />
          <span>Services</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('bookings')}
          className="py-2 rounded-xl glass-pill text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 text-[11px] font-bold press-scale"
        >
          <TicketSla3D size={15} />
          <span>Bookings ({Math.max(bookings.length, storeBookings.length)})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('cart')}
          className="py-2 rounded-xl glass-pill text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 text-[11px] font-bold press-scale"
        >
          <CartBasket3D size={15} />
          <span>Cart ({totalCartCount})</span>
        </button>
      </div>

      {/* Bottom Sheet Modals */}
      {activeSheet === 'cleaning' && (
        <ServiceSubCategorySheet
          title="Home Cleaning"
          options={HOME_CLEANING_SUBCATEGORIES}
          onSelectOption={handleAddSubOptionToCartOrCatalog}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'instant' && (
        <ServiceSubCategorySheet
          title="Experts at your doorstep"
          badgeText="in 15 mins"
          options={INSTANT_EXPERT_OPTIONS}
          onSelectOption={handleAddSubOptionToCartOrCatalog}
          onClose={() => setActiveSheet(null)}
        />
      )}
    </div>
  );
};

export const ExpressServicesScreen: React.FC<ExpressServicesScreenProps> = (props) => {
  const existingCtx = useOptionalHomeServices();
  if (existingCtx) {
    return <ExpressServicesDiscoveryContent {...props} />;
  }
  return (
    <HomeServicesProvider>
      <ExpressServicesDiscoveryContent {...props} />
    </HomeServicesProvider>
  );
};
