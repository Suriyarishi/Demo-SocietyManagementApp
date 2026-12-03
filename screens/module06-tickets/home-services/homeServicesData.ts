import React from 'react';
import type { Icon3DProps } from '../../../components/3d/Module3DIcons';
import {
  PlumbingWrench3D,
  PaintRoller3D,
  MoverTruck3D,
  LegalAgreement3D,
  CleaningSparkle3D,
  BathroomDroplet3D,
  MeterRecharge3D,
  CarpentryHammer3D,
  FlatHome3D,
} from '../../../components/3d/Module3DIcons';
import {
  InstantBolt3D,
  AcUnit3D,
  ElectricianTool3D,
  DrillCarpentry3D,
  ApplianceCombo3D,
  SofaClean3D,
  KitchenStove3D,
  BedroomRoom3D,
  FestiveDecor3D,
  VillaHome3D,
  HomeCleanBucket3D,
} from './HomeServices3DIcons';

export type ServiceMainCategoryId =
  | 'instant_15m'
  | 'home_cleaning'
  | 'home_painting'
  | 'ac_geyser'
  | 'plumbing_electric'
  | 'packers_movers'
  | 'rental_legal'
  | 'festive_decor';

export interface ServiceGridCategory {
  id: ServiceMainCategoryId;
  title: string;
  badgeText?: string;
  startingPrice: number;
  discountText?: string;
  Icon3D: React.FC<Icon3DProps>;
  opensSheet?: 'instant' | 'cleaning';
}

export interface SubCategoryOption {
  id: string;
  title: string;
  Icon3D: React.FC<Icon3DProps>;
  targetCategoryId: ServiceMainCategoryId;
  defaultSubFilter?: string;
  etaMinutes?: number;
  quickPrice?: number;
  summaryText?: string;
}

export interface ServiceOfferItem {
  id: string;
  tag: string;
  headline: string;
  promoCode: string;
  discountBadge: string;
}

export interface PackageTierPlan {
  id: string;
  groupKey: string;
  groupTitle: string;
  tierName: 'Essential' | 'Premium' | 'Elite' | 'Express Visit';
  rating: number;
  reviewsLabel: string;
  durationLabel: string;
  price: number;
  optionsCount: number;
  bullets: string[];
  category: 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning';
  etaMinutes: number;
}

export interface CartServiceItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning';
  price: number;
  quantity: number;
  bullets: string[];
  customNote?: string;
  Icon3D?: React.FC<Icon3DProps>;
}

export interface ServiceBookingRecord {
  id: string;
  title: string;
  dateStr: string;
  slotStr: string;
  amount: number;
  status: 'Scheduled' | 'Completed';
  promoApplied?: string;
  itemsCount: number;
}

export const PRIMARY_SERVICE_CATEGORIES: ServiceGridCategory[] = [
  {
    id: 'instant_15m',
    title: 'Instant Services',
    badgeText: '15m ⚡',
    startingPrice: 48,
    Icon3D: InstantBolt3D,
    opensSheet: 'instant',
  },
  {
    id: 'home_cleaning',
    title: 'Home Cleaning',
    badgeText: 'Up to 60% off',
    startingPrice: 449,
    Icon3D: HomeCleanBucket3D,
    opensSheet: 'cleaning',
  },
  {
    id: 'home_painting',
    title: 'Home Painting',
    badgeText: 'Flat 15% off',
    startingPrice: 799,
    Icon3D: PaintRoller3D,
  },
  {
    id: 'ac_geyser',
    title: 'AC, Geyser & Appliances',
    startingPrice: 349,
    Icon3D: AcUnit3D,
  },
  {
    id: 'plumbing_electric',
    title: 'Plumbing, Elec & Carpentry',
    startingPrice: 48,
    Icon3D: PlumbingWrench3D,
    opensSheet: 'instant',
  },
  {
    id: 'packers_movers',
    title: 'Packers & Movers',
    startingPrice: 2499,
    Icon3D: MoverTruck3D,
  },
  {
    id: 'rental_legal',
    title: 'Rent Agreement & Legal',
    startingPrice: 599,
    Icon3D: LegalAgreement3D,
  },
  {
    id: 'festive_decor',
    title: 'Festive Decor & Lights',
    startingPrice: 499,
    Icon3D: FestiveDecor3D,
  },
];

export const HOME_CLEANING_SUBCATEGORIES: SubCategoryOption[] = [
  {
    id: 'sc_full_house',
    title: 'Full House Cleaning',
    Icon3D: FlatHome3D,
    targetCategoryId: 'home_cleaning',
    defaultSubFilter: 'furnished_apt',
    quickPrice: 3379,
  },
  {
    id: 'sc_bathroom',
    title: 'Bathroom Cleaning',
    Icon3D: BathroomDroplet3D,
    targetCategoryId: 'home_cleaning',
    defaultSubFilter: 'mini',
    quickPrice: 449,
  },
  {
    id: 'sc_kitchen',
    title: 'Kitchen Cleaning',
    Icon3D: KitchenStove3D,
    targetCategoryId: 'home_cleaning',
    defaultSubFilter: 'mini',
    quickPrice: 899,
  },
  {
    id: 'sc_sofa',
    title: 'Sofa Cleaning',
    Icon3D: SofaClean3D,
    targetCategoryId: 'home_cleaning',
    defaultSubFilter: 'mini',
    quickPrice: 549,
  },
  {
    id: 'sc_room',
    title: 'Book By Room',
    Icon3D: BedroomRoom3D,
    targetCategoryId: 'home_cleaning',
    defaultSubFilter: 'book_room',
    quickPrice: 699,
  },
];

export const INSTANT_EXPERT_OPTIONS: SubCategoryOption[] = [
  {
    id: 'exp_plumbing',
    title: 'Plumbing',
    Icon3D: PlumbingWrench3D,
    targetCategoryId: 'plumbing_electric',
    etaMinutes: 15,
    quickPrice: 149,
    summaryText: 'Tap repair, flush valve & leak fix',
  },
  {
    id: 'exp_electrician',
    title: 'Electrician',
    Icon3D: ElectricianTool3D,
    targetCategoryId: 'plumbing_electric',
    etaMinutes: 15,
    quickPrice: 48,
    summaryText: 'Book an Electrician • Switchboard & fan check',
  },
  {
    id: 'exp_carpentry',
    title: 'Carpentry',
    Icon3D: DrillCarpentry3D,
    targetCategoryId: 'plumbing_electric',
    etaMinutes: 15,
    quickPrice: 199,
    summaryText: 'Door handle, hinge & wardrobe repair',
  },
  {
    id: 'exp_appliance',
    title: 'Appliance Repair',
    Icon3D: ApplianceCombo3D,
    targetCategoryId: 'ac_geyser',
    etaMinutes: 15,
    quickPrice: 249,
    summaryText: 'Washing machine, fridge & RO inspection',
  },
  {
    id: 'exp_ac',
    title: 'AC Services',
    Icon3D: AcUnit3D,
    targetCategoryId: 'ac_geyser',
    etaMinutes: 15,
    quickPrice: 399,
    summaryText: 'Split AC foam jet service & gas check',
  },
  {
    id: 'exp_bath',
    title: 'Bathroom Cleaning',
    Icon3D: BathroomDroplet3D,
    targetCategoryId: 'home_cleaning',
    etaMinutes: 15,
    quickPrice: 449,
    summaryText: 'Hard-water stain removal & grouting scrub',
  },
  {
    id: 'exp_sofa',
    title: 'Sofa Cleaning',
    Icon3D: SofaClean3D,
    targetCategoryId: 'home_cleaning',
    etaMinutes: 15,
    quickPrice: 549,
    summaryText: 'Vacuum extraction & fabric shampooing',
  },
  {
    id: 'exp_kitchen',
    title: 'Kitchen Cleaning',
    Icon3D: KitchenStove3D,
    targetCategoryId: 'home_cleaning',
    etaMinutes: 15,
    quickPrice: 899,
    summaryText: 'Chimney degreasing & hob sanitization',
  },
];

export const SERVICE_OFFERS: ServiceOfferItem[] = [
  {
    id: 'off_clean10',
    tag: 'HOME CLEANING OFFER',
    headline: '10% off on first booking',
    promoCode: 'NEWCLEAN10',
    discountBadge: '10% OFF',
  },
  {
    id: 'off_spot200',
    tag: 'FIRST CLEANING OFFER',
    headline: 'Flat ₹200 OFF on Deep Clean',
    promoCode: 'NEWCLEAN200',
    discountBadge: '₹200 OFF',
  },
  {
    id: 'off_vip15',
    tag: 'RESIDENT VIP PASS',
    headline: 'Save up to 15% on Home Services',
    promoCode: 'SOCIETY15',
    discountBadge: '15% VIP',
  },
];

export const CLEANING_PROPERTY_FILTERS: {
  id: string;
  title: string;
  Icon3D: React.FC<Icon3DProps>;
}[] = [
  { id: 'furnished_apt', title: 'Furnished Apartment', Icon3D: FlatHome3D },
  { id: 'unfurnished_apt', title: 'Unfurnished Apartment', Icon3D: BedroomRoom3D },
  { id: 'furnished_villa', title: 'Furnished Villa', Icon3D: VillaHome3D },
  { id: 'unfurnished_villa', title: 'Unfurnished Villa', Icon3D: VillaHome3D },
  { id: 'book_room', title: 'Book by Room', Icon3D: SofaClean3D },
  { id: 'mini', title: 'Mini Services', Icon3D: BathroomDroplet3D },
];

export const PACKAGE_TIERS_CATALOG: PackageTierPlan[] = [
  {
    id: 'pkg_fa_essential',
    groupKey: 'furnished_apt',
    groupTitle: 'Furnished Apartment',
    tierName: 'Essential',
    rating: 4.75,
    reviewsLabel: '13.7K+',
    durationLabel: '3 hrs 45 mins',
    price: 3379,
    optionsCount: 5,
    category: 'cleaning',
    etaMinutes: 30,
    bullets: [
      'Bathroom & kitchen deep cleaning',
      'Machine cleaning of floors, doors & windows',
      'Cobweb removal, ceiling & fan dusting',
      'Balcony & utility area cleaning',
    ],
  },
  {
    id: 'pkg_fa_premium',
    groupKey: 'furnished_apt',
    groupTitle: 'Furnished Apartment',
    tierName: 'Premium',
    rating: 4.71,
    reviewsLabel: '25K+',
    durationLabel: '4 hrs 15 mins',
    price: 3859,
    optionsCount: 5,
    category: 'cleaning',
    etaMinutes: 30,
    bullets: [
      'Includes everything in Essential Plan',
      'Cupboard cleaning (interior + exterior)',
      'Cabinet interior with utensil removal',
    ],
  },
  {
    id: 'pkg_fa_elite',
    groupKey: 'furnished_apt',
    groupTitle: 'Furnished Apartment',
    tierName: 'Elite',
    rating: 4.7,
    reviewsLabel: '10.4K+',
    durationLabel: '4 hrs 45 mins',
    price: 4289,
    optionsCount: 5,
    category: 'cleaning',
    etaMinutes: 30,
    bullets: [
      'Includes everything in Premium plan',
      'Sofa, carpet & mattress shampooing',
    ],
  },
  {
    id: 'pkg_ua_essential',
    groupKey: 'unfurnished_apt',
    groupTitle: 'Unfurnished Apartment',
    tierName: 'Essential',
    rating: 4.72,
    reviewsLabel: '22.8K+',
    durationLabel: '3 hrs',
    price: 3089,
    optionsCount: 5,
    category: 'cleaning',
    etaMinutes: 30,
    bullets: [
      'Bathroom & kitchen deep cleaning',
      'Machine scrubbing of floors & windows',
      'Cobweb removal, ceiling & fan dusting',
    ],
  },
  {
    id: 'pkg_ua_premium',
    groupKey: 'unfurnished_apt',
    groupTitle: 'Unfurnished Apartment',
    tierName: 'Premium',
    rating: 4.83,
    reviewsLabel: '28.2K+',
    durationLabel: '3 hrs 40 mins',
    price: 3709,
    optionsCount: 5,
    category: 'cleaning',
    etaMinutes: 30,
    bullets: [
      'Includes everything in Essential Plan',
      'Cupboard & wardrobe interior detailing',
      'Cabinet exterior & loft edge wipe-down',
    ],
  },
  {
    id: 'pkg_fv_essential',
    groupKey: 'furnished_villa',
    groupTitle: 'Furnished Villa',
    tierName: 'Essential',
    rating: 4.8,
    reviewsLabel: '4.2K+',
    durationLabel: '5 hrs',
    price: 5499,
    optionsCount: 3,
    category: 'cleaning',
    etaMinutes: 45,
    bullets: [
      'Full duplex floor machine scrubbing',
      '3+ bathrooms, modular kitchen & balconies',
    ],
  },
  {
    id: 'pkg_uv_essential',
    groupKey: 'unfurnished_villa',
    groupTitle: 'Unfurnished Villa',
    tierName: 'Essential',
    rating: 4.78,
    reviewsLabel: '3.1K+',
    durationLabel: '4 hrs 30 mins',
    price: 4799,
    optionsCount: 3,
    category: 'cleaning',
    etaMinutes: 45,
    bullets: [
      'Post-vacate sanitization & floor polish',
      'Window tracks, grills & staircase cleaning',
    ],
  },
  {
    id: 'pkg_room_combo',
    groupKey: 'book_room',
    groupTitle: 'Book by Room',
    tierName: 'Essential',
    rating: 4.82,
    reviewsLabel: '9.4K+',
    durationLabel: '1 hr 30 mins',
    price: 699,
    optionsCount: 4,
    category: 'cleaning',
    etaMinutes: 20,
    bullets: [
      'Master bedroom or living room deep vacuuming',
      'Window sill, fan & wardrobe exterior wipe',
    ],
  },
  {
    id: 'pkg_mini_bath',
    groupKey: 'mini',
    groupTitle: 'Mini Services',
    tierName: 'Express Visit',
    rating: 4.89,
    reviewsLabel: '42.1K+',
    durationLabel: '45 mins',
    price: 449,
    optionsCount: 3,
    category: 'cleaning',
    etaMinutes: 15,
    bullets: [
      'Hard-water tile & glass partition descaling',
      'Exhaust fan, sink & fittings disinfection',
    ],
  },
];

export const INITIAL_CART_ITEMS: CartServiceItem[] = [
  {
    id: 'cart_elec_visit',
    title: 'Electrician Service',
    subtitle: '15-min doorstep arrival',
    category: 'electrical',
    price: 48,
    quantity: 1,
    bullets: ['Book an Electrician', 'Inspection, switchboard & MCB diagnostics'],
    Icon3D: ElectricianTool3D,
  },
];

export const INITIAL_BOOKINGS: ServiceBookingRecord[] = [
  {
    id: 'SRV-8412',
    title: 'Geyser & AC Seasonal Checkup',
    dateStr: 'Today',
    slotStr: '04:00 PM – 05:00 PM',
    amount: 349,
    status: 'Scheduled',
    itemsCount: 1,
  },
  {
    id: 'SRV-7904',
    title: 'Bathroom Deep Scrubbing (Mini)',
    dateStr: '24 Nov 2026',
    slotStr: '10:00 AM – 11:00 AM',
    amount: 449,
    status: 'Completed',
    promoApplied: 'NEWCLEAN10',
    itemsCount: 1,
  },
];

export function getServiceCategoryIcon3D(
  cat: 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning'
): React.FC<Icon3DProps> {
  switch (cat) {
    case 'plumbing':
      return PlumbingWrench3D;
    case 'electrical':
      return MeterRecharge3D;
    case 'carpentry':
      return CarpentryHammer3D;
    case 'appliance':
      return ApplianceCombo3D;
    case 'cleaning':
    default:
      return HomeCleanBucket3D;
  }
}

export function createServiceBookingRecord(bookingData: {
  bookingId?: string;
  title?: string;
  service?: { title: string; price: number };
  date?: string;
  slot?: string;
  amount?: number;
  promoApplied?: string;
  itemsCount?: number;
}): ServiceBookingRecord {
  return {
    id: bookingData.bookingId || `SRV-${Math.floor(1000 + Math.random() * 9000)}`,
    title: bookingData.title || bookingData.service?.title || 'Home Service',
    dateStr: bookingData.date || 'Today',
    slotStr: bookingData.slot || '03:00 PM – 05:00 PM',
    amount: bookingData.amount ?? bookingData.service?.price ?? 0,
    status: 'Scheduled',
    promoApplied: bookingData.promoApplied,
    itemsCount: bookingData.itemsCount ?? 1,
  };
}

export function filterOutCheckedOutCartItems(
  cart: CartServiceItem[],
  checkedOutItems: CartServiceItem[]
): CartServiceItem[] {
  if (!checkedOutItems.length) return cart;
  const checkedOutIds = new Set(checkedOutItems.map((i) => i.id));
  return cart.filter((item) => !checkedOutIds.has(item.id));
}
