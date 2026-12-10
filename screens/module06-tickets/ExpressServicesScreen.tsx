import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import {
  PlumbingWrench3D,
  PrivacyShield3D,
  SearchOrb3D,
  TicketSla3D,
} from '../../components/3d/Module3DIcons';
import {
  CartBasket3D,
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
import { PhoneBottomSheet } from './home-services/PhoneBottomSheet';
import {
  ServiceImageThumb,
  SERVICE_IMAGE_URLS,
  resolveServiceImageUrl,
} from './home-services/ServiceImageThumb';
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
  imageUrl?: string;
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

export interface ExpressCatalogTarget {
  categoryId: string;
  title: string;
  subcategoryId?: string;
  propertyFilter?: string;
}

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
  initialCatalogTarget?: ExpressCatalogTarget | null;
}

const ROLE_OPTIONS: { id: ServiceActorRole; label: string; desc: string }[] = [
  { id: 'RESIDENT', label: 'Resident', desc: 'Discover, book & track flat services' },
  { id: 'PROVIDER', label: 'Service Provider', desc: 'Assigned jobs, travel & itemised quotes' },
  { id: 'ADMIN', label: 'Admin Ops', desc: 'Catalogue, society rules & dispatch' },
  { id: 'SECURITY', label: 'Gate Security', desc: 'Guard verification for technician visits' },
];

const CURATED_TOP_IDS = [
  'grp_instant',
  'cat_cleaning',
  'cat_ac',
  'cat_appliance',
  'cat_electrical',
  'cat_plumbing',
  'cat_carpentry',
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

function getShortCategoryLabel(name: string): string {
  switch (name) {
    case 'Instant Services':
      return 'Instant 15m';
    case 'Home Cleaning':
      return 'Cleaning';
    case 'AC Services':
      return 'AC Service';
    case 'Appliance Repair':
      return 'Appliances';
    case 'Electrical Services':
      return 'Electrician';
    case 'Plumbing Services':
      return 'Plumbing';
    case 'Carpentry & Repairs':
      return 'Carpentry';
    default:
      return name;
  }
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
  initialCatalogTarget = null,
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

  const [activeView, setActiveView] = useState<'hub' | 'catalog' | 'cart' | 'bookings'>(
    initialCatalogTarget ? 'catalog' : 'hub'
  );
  const [activeSheet, setActiveSheet] = useState<
    'instant' | 'cleaning' | 'all_categories' | 'alerts' | 'role' | null
  >(null);
  const [catalogConfig, setCatalogConfig] = useState<{
    categoryId: string;
    title: string;
    subcategoryId?: string;
    propertyFilter: string;
  }>({
    categoryId: initialCatalogTarget?.categoryId || 'cat_cleaning',
    title: initialCatalogTarget?.title || 'Full House Cleaning',
    subcategoryId: initialCatalogTarget?.subcategoryId,
    propertyFilter: initialCatalogTarget?.propertyFilter || 'all',
  });

  useEffect(() => {
    if (initialCatalogTarget) {
      setCatalogConfig({
        categoryId: initialCatalogTarget.categoryId,
        title: initialCatalogTarget.title,
        subcategoryId: initialCatalogTarget.subcategoryId,
        propertyFilter: initialCatalogTarget.propertyFilter || 'all',
      });
      setActiveView('catalog');
    }
  }, [initialCatalogTarget]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2400);
  };

  const portalTarget =
    typeof document !== 'undefined' ? document.getElementById('mobile-screen-viewport') : null;

  // Curated 7 categories + All Services tile (Miller's Law: clean 4x2 grid)
  const curatedCategories = useMemo(() => {
    const preferred = CURATED_TOP_IDS.map((id) =>
      activeSocietyCategories.find((c) => c.category_id === id)
    ).filter(Boolean) as ServiceCategoryRecord[];
    if (preferred.length >= 4) return preferred.slice(0, 7);
    return activeSocietyCategories.slice(0, 7);
  }, [activeSocietyCategories]);

  const societyServices = useMemo(
    () =>
      services.filter(
        (srv) => srv.is_active && srv.service_area_ids.includes(activeSocietyId)
      ),
    [services, activeSocietyId]
  );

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
    showToast(`Promo ${code} copied & applied for checkout`);
  };

  const openCategoryCatalog = (
    categoryId: string,
    title: string,
    subcategoryId?: string,
    propertyFilter = 'all'
  ) => {
    setActiveSheet(null);
    setCatalogConfig({ categoryId, title, subcategoryId, propertyFilter });
    setActiveView('catalog');
  };

  const handleSelectDomainService = (srv: ServiceCatalogueRecord) => {
    const matchedCat = activeSocietyCategories.find((c) => c.category_id === srv.category_id);
    openCategoryCatalog(
      srv.category_id,
      matchedCat?.category_name || srv.service_name,
      srv.subcategory_id,
      'all'
    );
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
          imageUrl: plan.imageUrl || SERVICE_IMAGE_URLS.cleaning,
        },
      ];
    });
    showToast(`Added ${plan.tierName} plan to My Cart`);
  };

  const handleAddOrIncrementService = (srv: ServiceCatalogueRecord) => {
    const unitPrice =
      srv.base_price && srv.base_price > 0
        ? srv.base_price
        : srv.inspection_fee && srv.inspection_fee > 0
        ? srv.inspection_fee
        : 199;
    const priceTag =
      srv.pricing_type === 'FIXED'
        ? 'Fixed Rate'
        : srv.pricing_type === 'INSPECTION_REQUIRED'
        ? 'Inspection Visit'
        : srv.pricing_type === 'STARTING_FROM'
        ? 'Starting Package'
        : 'Custom Quote';
    const resolvedImg =
      srv.image_url || resolveServiceImageUrl(`${srv.category_id} ${srv.service_name}`);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === srv.service_id);
      if (existing) {
        return prev.map((item) =>
          item.id === srv.service_id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: srv.service_id,
          title: srv.service_name,
          subtitle: `${priceTag} • ${srv.estimated_duration_minutes} mins`,
          category: mapDomainCategoryToExpress(srv.category_id),
          price: unitPrice,
          quantity: 1,
          bullets: (srv.included_items && srv.included_items.length > 0
            ? srv.included_items
            : [srv.service_description]
          ).slice(0, 2),
          imageUrl: resolvedImg,
        },
      ];
    });
    showToast(`Added ${srv.service_name} to My Cart`);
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
    if (!opt.quickPrice || opt.targetCategoryId === 'home_cleaning') {
      const targetCat =
        opt.targetCategoryId === 'home_cleaning' ? 'cat_cleaning' : opt.targetCategoryId;
      const targetTitle =
        targetCat === 'cat_sofa' ? 'Sofa & Carpet Clean' : opt.title;
      openCategoryCatalog(
        targetCat,
        targetTitle,
        opt.subcategoryId,
        opt.defaultSubFilter || 'all'
      );
      return;
    }

    const cartId = `cart_${opt.id}`;
    const resolvedImg =
      opt.imageUrl || resolveServiceImageUrl(`${opt.targetCategoryId} ${opt.title}`);
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === cartId);
      if (exists) return prev;
      return [
        ...prev,
        {
          id: cartId,
          title: `${opt.title} Service`,
          subtitle: `${opt.etaMinutes || 15}-min doorstep arrival`,
          category: mapDomainCategoryToExpress(opt.targetCategoryId),
          price: opt.quickPrice ?? 149,
          quantity: 1,
          bullets: [opt.summaryText || `Book ${opt.title} specialist`, '30-day rework warranty'],
          Icon3D: opt.Icon3D,
          imageUrl: resolvedImg,
        },
      ];
    });
    showToast(`Added ${opt.title} to Cart`);
    setActiveView('cart');
  };

  const handleCategoryCardTap = (cat: ServiceCategoryRecord) => {
    setActiveSheet(null);
    if (cat.category_id === 'cat_cleaning') {
      setActiveSheet('cleaning');
      return;
    }
    if (cat.category_id === 'grp_instant') {
      setActiveSheet('instant');
      return;
    }
    openCategoryCatalog(cat.category_id, cat.category_name);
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
        category: mapDomainCategoryToExpress(first.category),
        price: checkoutItems.reduce((s, i) => s + i.price * i.quantity, 0),
        etaMinutes: 15,
        rating: 4.9,
        jobsCompleted: 320,
        description: first.bullets[0] || first.subtitle,
        imageUrl: first.imageUrl || resolveServiceImageUrl(`${first.category} ${first.title}`),
      });
    }
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  if (activeView === 'catalog') {
    return (
      <ServiceCatalogView
        categoryId={catalogConfig.categoryId}
        categoryTitle={catalogConfig.title}
        initialSubcategoryId={catalogConfig.subcategoryId}
        initialPropertyFilter={catalogConfig.propertyFilter}
        unitLabel={residentProfile.flat_number || unitLabel}
        cartItems={cartItems}
        onBack={() => setActiveView('hub')}
        onOpenCart={() => setActiveView('cart')}
        onAddOrIncrementPlan={handleAddOrIncrementPlan}
        onDecrementPlan={handleDecrementPlan}
        onAddOrIncrementService={handleAddOrIncrementService}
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
          showToast('Saved service note');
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

  const toastNode = toastMsg ? (
    <div
      className={`${
        portalTarget ? 'absolute' : 'fixed'
      } top-3 left-3 right-3 z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-white/10 text-xs font-semibold shadow-xl flex items-center gap-2 animate-in slide-in-from-top duration-200`}
    >
      <CheckCircle2 size={15} className="text-[#0ECD5A] shrink-0" />
      <span className="flex-1 text-[11.5px] leading-tight">{toastMsg}</span>
    </div>
  ) : null;

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] pb-20 text-left animate-in fade-in duration-200 relative">
      {portalTarget ? createPortal(toastNode, portalTarget) : toastNode}

      <div className="flex flex-col gap-5">
        {/* 1. Clean Single-Row Minimal Sticky Header */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
              aria-label="Back"
            >
              <ArrowLeft size={18} strokeWidth={2.3} />
            </button>

            <button
              type="button"
              onClick={onOpenFlatSwitcher}
              disabled={!onOpenFlatSwitcher}
              className="min-w-0 flex-1 text-left"
            >
              <h1 className="text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight truncate">
                Home Services
              </h1>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#04BB49] shrink-0" />
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                  {residentProfile.flat_number}
                </span>
                {onOpenFlatSwitcher && (
                  <ChevronDown size={12} className="text-slate-400 shrink-0" />
                )}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenHelpdesk && (
              <button
                type="button"
                onClick={onOpenHelpdesk}
                className="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-[11px] font-bold text-slate-700 dark:text-slate-200 transition-colors press-scale whitespace-nowrap"
              >
                Helpdesk
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveSheet('alerts')}
              className="relative w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale"
              aria-label="Notifications"
            >
              <Bell size={16} />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-crimson-600 text-white text-[9px] font-extrabold flex items-center justify-center">
                  {unreadNotificationCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* 2. Prominent Search Field */}
        <div className="px-4 -mt-1">
          <div className="relative flex items-center h-12 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/90 dark:border-white/10 focus-within:border-[#04BB49] focus-within:ring-4 focus-within:ring-[#04BB49]/10 shadow-2xs transition-all">
            <div className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center shrink-0 ml-2 mr-2.5 pointer-events-none">
              <SearchOrb3D size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cleaning, AC service, plumber..."
              className="w-full h-full pr-9 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-[13px] font-medium outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="w-7 h-7 mr-2 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-500"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Provisional Unit Guard OR Active Booking Compact Card */}
        {residentProfile.flat_status === 'provisional' && (
          <div className="px-4 -mt-2">
            <div className="p-3 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300/60 dark:border-amber-700/40 flex items-center gap-2.5">
              <AlertTriangle size={15} className="text-amber-600 dark:text-amber-400 shrink-0" />
              <p className="text-[11px] font-medium text-amber-900 dark:text-amber-200 leading-snug">
                <strong className="font-bold">{residentProfile.flat_number}</strong> is provisional. Verify unit to confirm bookings.
              </p>
            </div>
          </div>
        )}

        {activeOngoingBooking && !trimmedQuery && (
          <div className="px-4 -mt-2">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0B0F19] border border-amber-300/70 dark:border-amber-500/30 shadow-2xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center shrink-0">
                  <Wrench size={17} className="text-amber-600 dark:text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      {activeOngoingBooking.booking_status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-[13px] font-bold text-slate-900 dark:text-white truncate mt-0.5">
                    {activeOngoingBooking.service_name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('bookings')}
                className="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-[#04BB49] text-white text-xs font-bold shrink-0 press-scale"
              >
                Track
              </button>
            </div>
          </div>
        )}

        {/* Role Switcher Inline Card ONLY when not RESIDENT */}
        {actorRole !== 'RESIDENT' && (
          <div className="px-4 -mt-1 animate-in fade-in duration-150">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-[#04BB49]/40 shadow-sm flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#038334] dark:text-[#0ECD5A]">
                  {actorRole} Workspace Active
                </span>
                <span className="text-[10.5px] font-mono font-bold text-slate-500">
                  {actorRole === 'PROVIDER' && `${storeBookings.length} Jobs`}
                  {actorRole === 'ADMIN' && `${activeSocietyCategories.length}/15 Categories`}
                  {actorRole === 'SECURITY' && `${gateVisits.length} Gate Visits`}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {actorRole === 'PROVIDER' &&
                  'Role-isolated Technician view is wired to live store (Flows 7).'}
                {actorRole === 'ADMIN' &&
                  'Society catalogue, pricing, queue & analytics console arrives in Flow 9.'}
                {actorRole === 'SECURITY' &&
                  'Guard entry check-in & approval arrives in Flow 8.'}
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                {actorRole === 'SECURITY' && onOpenGateHub && (
                  <button
                    type="button"
                    onClick={onOpenGateHub}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-xs font-bold press-scale"
                  >
                    Open Gate Kiosk
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActorRole('RESIDENT')}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 press-scale"
                >
                  Back to Resident View
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Search Results View OR Airy Hub Stream */}
        {trimmedQuery ? (
          <div className="px-4 flex flex-col gap-3 animate-in fade-in duration-150">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {searchMatchedServices.length} matching services
            </span>

            {searchMatchedServices.length > 0 ? (
              searchMatchedServices.map((srv) => {
                const Icon3D = resolveCategoryIcon3D(
                  activeSocietyCategories.find((c) => c.category_id === srv.category_id)
                    ?.category_icon_key
                );
                const priceSummary = formatServicePricingSummary(srv);
                return (
                  <button
                    key={srv.service_id}
                    type="button"
                    onClick={() => handleSelectDomainService(srv)}
                    className="p-3.5 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 hover:border-[#04BB49]/50 text-left flex items-center justify-between gap-3 press-scale"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <ServiceImageThumb
                        src={srv.image_url}
                        hint={`${srv.category_id} ${srv.service_name}`}
                        alt={srv.service_name}
                        className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                        fallback={<Icon3D size={26} />}
                      />
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                          {srv.service_name}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {srv.service_description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-extrabold text-slate-900 dark:text-white block">
                        {priceSummary.primaryLabel}
                      </span>
                      <span className="text-[10px] text-[#038334] dark:text-[#0ECD5A] font-medium block">
                        {priceSummary.secondaryNote}
                      </span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="p-8 rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/70 dark:border-white/10 text-center flex flex-col items-center gap-2">
                <SearchOrb3D size={36} />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  No services found
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Try searching for cleaning, AC repair, plumbing, or pest control.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-1 px-4 py-2 rounded-xl bg-slate-900 dark:bg-[#04BB49] text-white text-xs font-bold press-scale"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 3. Airy 4x2 Category Grid (Zero Wall of Cluttered Micro-Cards) */}
            <section className="px-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                  What do you need help with?
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveSheet('all_categories')}
                  className="text-xs font-bold text-[#038334] dark:text-[#0ECD5A] flex items-center gap-0.5"
                >
                  <span>All {activeSocietyCategories.length}</span>
                  <ChevronRight size={14} />
                </button>
              </div>

              {curatedCategories.length > 0 ? (
                <div className="grid grid-cols-4 gap-x-2.5 gap-y-4">
                  {curatedCategories.map((cat) => {
                    const Icon3D = resolveCategoryIcon3D(cat.category_icon_key);
                    const isInstant = cat.category_id === 'grp_instant';
                    return (
                      <button
                        key={cat.category_id}
                        type="button"
                        onClick={() => handleCategoryCardTap(cat)}
                        className="flex flex-col items-center gap-2 text-center press-scale relative group"
                      >
                        {isInstant && (
                          <span className="absolute -top-1.5 right-0.5 z-10 px-1.5 py-0.5 rounded-full bg-[#04BB49] text-white text-[8.5px] font-extrabold shadow-xs leading-none">
                            15m
                          </span>
                        )}
                        <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/75 dark:border-white/10 group-hover:border-[#04BB49]/60 shadow-2xs flex items-center justify-center transition-all">
                          <Icon3D size={30} />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight line-clamp-1">
                          {getShortCategoryLabel(cat.category_name)}
                        </span>
                      </button>
                    );
                  })}

                  {/* 8th Grid Tile: Expand Full 15-Category Directory */}
                  <button
                    type="button"
                    onClick={() => setActiveSheet('all_categories')}
                    className="flex flex-col items-center gap-2 text-center press-scale group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/60 border border-[#04BB49]/30 shadow-2xs flex items-center justify-center text-[#038334] dark:text-[#0ECD5A]">
                      <LayoutGrid size={24} strokeWidth={2.2} />
                    </div>
                    <span className="text-[11px] font-bold text-[#038334] dark:text-[#0ECD5A] leading-tight">
                      More
                    </span>
                  </button>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-center flex flex-col items-center gap-1.5">
                  <ShieldCheck size={24} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-800 dark:text-white">
                    No categories enabled for {residentProfile.society_name}
                  </span>
                </div>
              )}
            </section>

            {/* 4. Subtle Verified Assurance Strip (Replaces oversized stacked hero) */}
            <section className="px-4">
              <div className="px-3.5 py-2.5 rounded-2xl bg-white/90 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <ShieldCheck size={14} className="text-[#04BB49] shrink-0" />
                  Police Vetted
                </span>
                <span className="text-slate-300 dark:text-white/15">•</span>
                <span className="whitespace-nowrap">Upfront Quotes</span>
                <span className="text-slate-300 dark:text-white/15">•</span>
                <span className="whitespace-nowrap">30d Warranty</span>
              </div>
            </section>

            {/* 5. Featured Service Photo Cards (Generated Editorial Visuals) */}
            <section className="flex flex-col gap-2.5">
              <div className="px-4 flex items-center justify-between">
                <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Popular in {residentProfile.society_name.split(' ')[0]}
                </h2>
                <span className="text-[11px] font-medium text-slate-400">Most booked</span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-4 py-0.5">
                {[
                  {
                    id: 'feat_clean',
                    title: 'Full Home Deep Clean',
                    sub: '3h 45m • ★ 4.8',
                    price: 3379,
                    src: SERVICE_IMAGE_URLS.cleaning,
                    onTap: () =>
                      openCategoryCatalog(
                        'cat_cleaning',
                        'Home Cleaning',
                        'sub_cl_full',
                        'furnished_apt'
                      ),
                  },
                  {
                    id: 'feat_ac',
                    title: 'Split AC Foam Wash',
                    sub: '60 mins • ★ 4.9',
                    price: 549,
                    src: SERVICE_IMAGE_URLS.ac,
                    onTap: () => openCategoryCatalog('cat_ac', 'AC Services', 'sub_ac_service'),
                  },
                  {
                    id: 'feat_pest',
                    title: 'Cockroach & Gel Control',
                    sub: '45 mins • ★ 4.8',
                    price: 799,
                    src: SERVICE_IMAGE_URLS.pest,
                    onTap: () => openCategoryCatalog('cat_pest', 'Pest Control', 'sub_ps_general'),
                  },
                  {
                    id: 'feat_sofa',
                    title: '3-Seater Sofa Shampoo',
                    sub: '45 mins • ★ 4.8',
                    price: 549,
                    src: SERVICE_IMAGE_URLS.sofa,
                    onTap: () =>
                      openCategoryCatalog('cat_sofa', 'Sofa & Carpet Clean', 'sub_sf_sofa'),
                  },
                  {
                    id: 'feat_paint',
                    title: '1-BHK & Wall Painting',
                    sub: '1 day • ★ 4.8',
                    price: 2499,
                    src: SERVICE_IMAGE_URLS.painting,
                    onTap: () =>
                      openCategoryCatalog('cat_painting', 'Home Painting', 'sub_pt_interior'),
                  },
                  {
                    id: 'feat_plumb',
                    title: 'Tap & Sink Leak Fix',
                    sub: '15m Express • ★ 4.9',
                    price: 149,
                    src: SERVICE_IMAGE_URLS.plumbing,
                    onTap: () => openCategoryCatalog('cat_plumbing', 'Plumbing', 'sub_pl_taps'),
                  },
                ].map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={card.onTap}
                    className="w-[208px] rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 hover:border-[#04BB49]/60 shadow-2xs overflow-hidden text-left shrink-0 press-scale group"
                  >
                    <ServiceImageThumb
                      src={card.src}
                      alt={card.title}
                      className="w-full aspect-[16/10] bg-slate-100 dark:bg-white/5 overflow-hidden"
                      imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-3 flex flex-col gap-1">
                      <span className="text-[12.5px] font-extrabold text-slate-900 dark:text-white leading-tight truncate block">
                        {card.title}
                      </span>
                      <div className="flex items-center justify-between text-[11px] pt-0.5">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">
                          {card.sub}
                        </span>
                        <span className="font-mono font-extrabold text-[#038334] dark:text-[#0ECD5A]">
                          ₹{card.price}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 6. Minimal Cohesive Offers Strip (Consistent Surface Design) */}
            <section className="flex flex-col gap-2.5">
              <div className="px-4 flex items-center justify-between">
                <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Offers for {residentProfile.society_name.split(' ')[0]}
                </h2>
                <span className="text-[11px] font-medium text-slate-400">Tap to copy</span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-4 py-0.5">
                {activeCoupons.map((coupon) => (
                  <button
                    key={coupon.offer_id}
                    type="button"
                    onClick={() => handleCopyPromo(coupon.coupon_code)}
                    className="min-w-[248px] p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 hover:border-[#04BB49]/50 text-left flex items-center justify-between gap-3 shrink-0 shadow-2xs press-scale"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider block">
                        {coupon.discount_type === 'PERCENTAGE'
                          ? `${coupon.discount_value}% OFF`
                          : `FLAT ₹${coupon.discount_value} OFF`}
                      </span>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug mt-0.5 line-clamp-2">
                        {coupon.description}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/10 font-mono text-[10.5px] font-bold text-slate-800 dark:text-slate-200">
                        <Copy size={10} />
                        <span>{coupon.coupon_code}</span>
                      </span>
                    </div>
                    <PromoTicket3D size={32} />
                  </button>
                ))}
              </div>
            </section>

            {/* 6. Resume Cart Strip (Only if user has pending items) */}
            {cartItems.length > 0 && (
              <section className="px-4">
                <div className="p-3.5 rounded-2xl bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/60 border border-[#04BB49]/30 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider block">
                      {totalCartCount} {totalCartCount === 1 ? 'item' : 'items'} in cart
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate block mt-0.5">
                      {cartItems[0].title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTriggerCheckout(cartItems)}
                    className="h-9 px-3.5 rounded-xl bg-[#04BB49] hover:bg-[#03963B] text-white text-xs font-bold shrink-0 press-scale"
                  >
                    Pick Slot
                  </button>
                </div>
              </section>
            )}

            {/* 7. Popular 15m Services */}
            <section className="px-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                  15m Express Repairs
                </h2>
                <button
                  type="button"
                  onClick={() => openCategoryCatalog('cat_cleaning', 'Full House Cleaning')}
                  className="text-xs font-bold text-[#038334] dark:text-[#0ECD5A] flex items-center gap-0.5"
                >
                  <span>Deep Cleaning</span>
                  <ChevronRight size={14} />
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
                    className={`h-8 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all press-scale ${
                      activeFilter === c.id
                        ? 'bg-slate-900 dark:bg-[#04BB49] text-white'
                        : 'bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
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
                      className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 hover:border-[#04BB49]/50 transition-all cursor-pointer flex items-center justify-between gap-3 press-scale shadow-2xs"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <ServiceImageThumb
                          hint={`${service.category} ${service.title}`}
                          alt={service.title}
                          className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                          fallback={<ServiceIcon size={26} />}
                        />
                        <div className="min-w-0">
                          <h4 className="text-[13.5px] font-bold text-slate-900 dark:text-white leading-snug truncate">
                            {service.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            <span className="inline-flex items-center gap-1 text-[#038334] dark:text-[#0ECD5A] font-semibold">
                              <Clock size={11} />
                              ~{service.etaMinutes}m
                            </span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                              <Star size={11} className="fill-current" />
                              {service.rating}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white">
                          ₹{service.price}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[11px] font-extrabold">
                          Book
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Discrete Workspace Mode Trigger at Footer (Keeps top canvas clean for Residents) */}
            <div className="px-4 pt-1 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setActiveSheet('role')}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-[10.5px] font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center gap-1.5"
              >
                <Sparkles size={11} className="text-[#04BB49]" />
                <span>Workspace Mode: {actorRole}</span>
                <ChevronDown size={11} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Clean Single Sub-Navigation Dock */}
      <nav className="sticky bottom-0 left-0 right-0 z-30 mt-5 px-4 py-2.5 glass-dock border-t border-slate-200/80 dark:border-white/10 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setActiveView('hub')}
          className="h-10 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] border border-[#04BB49]/30 flex items-center justify-center gap-1.5 text-xs font-extrabold press-scale"
        >
          <PlumbingWrench3D size={16} />
          <span>Explore</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('bookings')}
          className="h-10 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 text-xs font-bold press-scale"
        >
          <TicketSla3D size={16} />
          <span>Bookings ({Math.max(bookings.length, storeBookings.length)})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('cart')}
          className="h-10 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 text-xs font-bold press-scale"
        >
          <CartBasket3D size={16} />
          <span>Cart ({totalCartCount})</span>
        </button>
      </nav>

      {/* Bottom Sheet: Home Cleaning */}
      {activeSheet === 'cleaning' && (
        <ServiceSubCategorySheet
          title="Home Cleaning"
          subtitle="Choose full apartment, kitchen, bath, or room-wise packages"
          options={HOME_CLEANING_SUBCATEGORIES}
          onSelectOption={handleAddSubOptionToCartOrCatalog}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {/* Bottom Sheet: 15-min Doorstep Experts */}
      {activeSheet === 'instant' && (
        <ServiceSubCategorySheet
          title="Experts at your doorstep"
          subtitle="Verified society staff arriving within 15 minutes"
          badgeText="in 15 mins"
          options={INSTANT_EXPERT_OPTIONS}
          onSelectOption={handleAddSubOptionToCartOrCatalog}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {/* Bottom Sheet: All 15 Categories Directory */}
      {activeSheet === 'all_categories' && (
        <PhoneBottomSheet onClose={() => setActiveSheet(null)}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[18px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                All Home Services ({activeSocietyCategories.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Available in {residentProfile.society_name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSheet(null)}
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200 flex items-center justify-center press-scale"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {activeSocietyCategories.map((cat) => {
              const Icon3D = resolveCategoryIcon3D(cat.category_icon_key);
              const startPrice = minPriceByCategory[cat.category_id];
              return (
                <button
                  key={cat.category_id}
                  type="button"
                  onClick={() => handleCategoryCardTap(cat)}
                  className="p-3 rounded-2xl bg-slate-50/90 hover:bg-[#E8FBF0]/60 dark:bg-white/[0.04] dark:hover:bg-[#0A2E18]/40 border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-3 text-left press-scale"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ServiceImageThumb
                      src={cat.image_url}
                      hint={cat.category_id}
                      alt={cat.category_name}
                      className="w-12 h-12 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                      fallback={<Icon3D size={24} />}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {cat.category_name}
                        </span>
                        {cat.is_operator_group && (
                          <span className="px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 text-[9px] font-bold">
                            Special
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate block mt-0.5">
                        {cat.category_description}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A]">
                      {startPrice ? `Starts ₹${startPrice}` : 'Quote'}
                    </span>
                    <ChevronRight size={14} className="text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </PhoneBottomSheet>
      )}

      {/* Bottom Sheet: Notifications */}
      {activeSheet === 'alerts' && (
        <PhoneBottomSheet onClose={() => setActiveSheet(null)}>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Service Alerts ({notifications.filter((n) => n.recipient_role === actorRole).length})
            </h3>
            <button
              type="button"
              onClick={() => setActiveSheet(null)}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 flex items-center justify-center"
            >
              <X size={15} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {notifications
              .filter((n) => n.recipient_role === actorRole)
              .map((evt) => (
                <button
                  key={evt.event_id}
                  type="button"
                  onClick={() => markNotificationRead(evt.event_id)}
                  className={`p-3 rounded-2xl text-left border transition-colors ${
                    evt.read_at
                      ? 'bg-slate-50 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/5 opacity-75'
                      : 'bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50 border-[#04BB49]/35'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    {evt.title}
                  </span>
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 block mt-0.5">
                    {evt.message}
                  </span>
                </button>
              ))}
          </div>
        </PhoneBottomSheet>
      )}

      {/* Bottom Sheet: Workspace Role Switcher */}
      {activeSheet === 'role' && (
        <PhoneBottomSheet onClose={() => setActiveSheet(null)}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Switch Service Role
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Preview multi-actor workflows on shared live bookings
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSheet(null)}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 flex items-center justify-center"
            >
              <X size={15} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {ROLE_OPTIONS.map((opt) => {
              const selected = actorRole === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setActorRole(opt.id);
                    setActiveSheet(null);
                  }}
                  className={`p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 press-scale ${
                    selected
                      ? 'border-[#04BB49] bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50'
                      : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/70 dark:border-white/10'
                  }`}
                >
                  <div>
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                      {opt.desc}
                    </span>
                  </div>
                  {selected && (
                    <CheckCircle2 size={18} className="text-[#04BB49] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </PhoneBottomSheet>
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
