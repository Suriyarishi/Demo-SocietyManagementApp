import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Copy,
  Star,
} from 'lucide-react';
import { ExpressToolbox3D } from '../../components/3d/Vector3DElements';
import {
  CleaningSparkle3D,
  CarpentryHammer3D,
  MeterRecharge3D,
  PaintRoller3D,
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
  PRIMARY_SERVICE_CATEGORIES,
  SERVICE_OFFERS,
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
}

export const ExpressServicesScreen: React.FC<ExpressServicesScreenProps> = ({
  onBack,
  onSelectService,
  unitLabel = 'Flat 1204 • Tower 2',
  cartItems: externalCart,
  onCartChange,
  bookings = INITIAL_BOOKINGS,
  onCheckoutCart,
}) => {
  const [internalCart, setInternalCart] = useState<CartServiceItem[]>(INITIAL_CART_ITEMS);
  const cartItems = externalCart ?? internalCart;

  const setCartItems = (updater: CartServiceItem[] | ((prev: CartServiceItem[]) => CartServiceItem[])) => {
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
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2400);
  };

  const handleCopyPromo = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setAppliedPromo(code);
    showToast(`Promo code ${code} copied & ready at checkout!`);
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

    // Add 15-min doorstep expert service to cart or open Cart cleanly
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

  const handlePrimaryCategoryClick = (catId: string, opensSheet?: 'instant' | 'cleaning', title?: string) => {
    if (opensSheet) {
      setActiveSheet(opensSheet);
      return;
    }
    setCatalogConfig({ title: title || 'Home Services', propertyFilter: 'all' });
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
        unitLabel={unitLabel}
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
            prev
              .map((item) =>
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
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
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

      <div className="flex flex-col gap-4">
        {/* 1. Frosted Top Header Bar (Unit / Title / Cart) */}
        <div className="px-4 py-2.5 glass-dock sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
              aria-label="Back"
            >
              <ArrowLeft size={17} strokeWidth={2.4} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#04BB49] animate-pulse shrink-0" />
                <span className="text-[10px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-widest truncate">
                  {unitLabel}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                Home Services
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveView('cart')}
            className="h-9 px-2.5 rounded-xl glass-pill flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white press-scale shrink-0"
          >
            <CartBasket3D size={16} />
            <span>Cart</span>
            {totalCartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#04BB49] text-white text-[10px] font-extrabold leading-none">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>

        {/* 2. Redesigned Spotlight & Society Verified Guarantee Card */}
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
                <span>~15m Arrival</span>
              </span>
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 shadow-2xs">
                <GeyserHeater3D size={46} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                  AC, Geyser &amp; Deep Clean Suite
                </h3>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  Fixed society rates, police-vetted staff &amp; 30-day rework warranty.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200/70 dark:border-white/10 relative z-10">
              {[
                { label: 'Police Vetted', Icon3D: PrivacyShield3D },
                { label: 'Zero Haggle', Icon3D: MeterRecharge3D },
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

        {/* 3. Search Input */}
        <div className="px-4">
          <div className="relative flex items-center h-[50px] rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900/90 focus-within:bg-white dark:focus-within:bg-obsidian-900 focus-within:border-cobalt-600 focus-within:ring-4 focus-within:ring-cobalt-500/15 shadow-2xs transition-all">
            <div className="w-8 h-8 rounded-xl bg-white dark:bg-obsidian-800 border border-slate-200/90 dark:border-obsidian-700 shadow-2xs flex items-center justify-center shrink-0 ml-2 mr-2.5 pointer-events-none">
              <SearchOrb3D size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AC service, cleaning, electrician..."
              className="w-full h-full pr-10 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-xs font-semibold outline-none"
            />
          </div>
        </div>

        {/* 4. 8-Category Service Bento Grid (Reference Image 1 Parameters) */}
        <div className="px-4 flex flex-col gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-0.5">
            Service Categories
          </span>
          <div className="grid grid-cols-4 gap-2">
            {PRIMARY_SERVICE_CATEGORIES.map((cat) => {
              const Icon3D = cat.Icon3D;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handlePrimaryCategoryClick(cat.id, cat.opensSheet, cat.title)}
                  className="p-2 rounded-2xl glass-card hover:border-[#04BB49]/60 flex flex-col items-center justify-between gap-1.5 text-center transition-all press-scale relative min-h-[96px]"
                >
                  {cat.badgeText && (
                    <span className="px-1.5 py-0.5 rounded-md bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[8.5px] font-extrabold leading-none whitespace-nowrap">
                      {cat.badgeText}
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl bg-slate-50/80 dark:bg-obsidian-850 border border-slate-200/60 dark:border-white/10 flex items-center justify-center">
                    <Icon3D size={26} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2">
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Offers For You Horizontal Carousel */}
        <div className="flex flex-col gap-2">
          <div className="px-4 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Offers For You
            </span>
            <span className="text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
              Tap code to copy
            </span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar px-4 py-0.5">
            {SERVICE_OFFERS.map((offer) => (
              <div
                key={offer.id}
                onClick={() => handleCopyPromo(offer.promoCode)}
                className="min-w-[238px] p-3.5 rounded-2xl glass-card hover:border-[#04BB49]/50 cursor-pointer flex items-center justify-between gap-3 shrink-0 transition-all press-scale"
              >
                <div className="min-w-0">
                  <span className="text-[9.5px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                    {offer.tag}
                  </span>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight mt-0.5">
                    {offer.headline}
                  </h4>
                  <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] font-mono text-[10px] font-bold">
                    <Copy size={10} />
                    <span>{offer.promoCode}</span>
                  </span>
                </div>
                <PromoTicket3D size={32} />
              </div>
            ))}
          </div>
        </div>

        {/* 6. In the Spotlight: VIP Membership + Resume Pending Booking + Quick Deals */}
        <div className="px-4 flex flex-col gap-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            In the Spotlight
          </span>

          {/* VIP Pass Row */}
          <div
            onClick={() => handleCopyPromo('SOCIETY15')}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-obsidian-900 via-obsidian-950 to-slate-900 text-white border border-amber-500/30 flex items-center justify-between gap-3 cursor-pointer press-scale shadow-sm"
          >
            <div className="flex items-center gap-3 min-w-0">
              <VipCrown3D size={34} />
              <div className="min-w-0">
                <span className="text-[9.5px] font-extrabold uppercase tracking-widest text-amber-400 block">
                  Resident VIP Membership
                </span>
                <h4 className="text-xs font-extrabold text-white leading-tight truncate">
                  Save up to 15% off on Home Services
                </h4>
                <span className="text-[10.5px] text-slate-300 font-mono block mt-0.5">
                  Starting @ ₹199
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-amber-400 shrink-0" />
          </div>

          {/* Resume Pending Booking Banner */}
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

          {/* Quick Highlight Mini Cards (Painting / Deep Clean / Repairs) */}
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                title: 'Festive Painting',
                sub: 'Flat 15% off',
                Icon3D: PaintRoller3D,
                onTap: () => {
                  setCatalogConfig({ title: 'Festive Painting', propertyFilter: 'all' });
                  setActiveView('catalog');
                },
              },
              {
                title: 'Deep Cleaning',
                sub: 'Up to 60% off',
                Icon3D: CleaningSparkle3D,
                onTap: () => setActiveSheet('cleaning'),
              },
              {
                title: 'Home Repairs',
                sub: 'Starting @ ₹48',
                Icon3D: CarpentryHammer3D,
                onTap: () => setActiveSheet('instant'),
              },
            ].map(({ title, sub, Icon3D, onTap }) => (
              <button
                key={title}
                type="button"
                onClick={onTap}
                className="p-2.5 rounded-2xl glass-card hover:border-cobalt-500/50 flex flex-col items-start gap-1.5 text-left press-scale"
              >
                <Icon3D size={22} />
                <span className="text-[11px] font-extrabold text-slate-900 dark:text-white leading-tight block">
                  {title}
                </span>
                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {sub}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 7. Quick On-Demand Repair Catalog */}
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
                      <span className="text-[9.5px] text-slate-500 dark:text-slate-400">fixed</span>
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
      </div>

      {/* Sub-Navigation Dock inside Services Module (Services / My Bookings / Cart) */}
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
          <span>My Bookings ({bookings.length})</span>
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

      {/* Sub-Category Sheets (Reference Images 2 & 3 Parameters) */}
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
