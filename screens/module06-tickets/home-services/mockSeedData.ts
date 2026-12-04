/**
 * MOCK_SEED_DATA — Complete Synced Local Dataset for Home Services Module
 * Every single one of the 15 categories and 55+ subcategories (Spec Section 2.1 & 2.2)
 * carries explicit image_url paths and realistic bookable services across all pricing modes.
 */
import type {
  AdminAuditLogEntry,
  CancellationPolicyRecord,
  OfferCouponRecord,
  ProviderAssignmentRecord,
  ServiceBookingEntity,
  ServiceCatalogueRecord,
  ServiceCategoryRecord,
  ServiceComplaintRecord,
  ServiceGateVisitRecord,
  ServiceNotificationEvent,
  ServicePaymentRecord,
  ServiceProviderRecord,
  ServiceQuoteRecord,
  ServiceReviewRecord,
  ServiceSlotRecord,
  ServiceSubcategoryRecord,
} from './schema';

const SEED_TS = '2026-12-01T09:00:00+05:30';
export const ALL_SOC = ['soc_prestige', 'soc_sobha', 'soc_godrej'];
export const PRESTIGE_SOBHA = ['soc_prestige', 'soc_sobha'];

const IMG = {
  cleaning: '/assets/home-services/deep-cleaning.jpg',
  ac: '/assets/home-services/ac-service.jpg',
  appliance: '/assets/home-services/appliance-repair.jpg',
  electrical: '/assets/home-services/electrical-repair.jpg',
  plumbing: '/assets/home-services/plumbing-repair.jpg',
  carpentry: '/assets/home-services/carpentry-repair.jpg',
  painting: '/assets/home-services/painting-renovation.jpg',
  pest: '/assets/home-services/pest-control.jpg',
  sofa: '/assets/home-services/sofa-carpet-clean.jpg',
  movers: '/assets/home-services/packers-movers.jpg',
  improve: '/assets/home-services/home-improvement.jpg',
  laundry: '/assets/home-services/laundry-dryclean.jpg',
  legal: '/assets/home-services/rental-legal.jpg',
  festive: '/assets/home-services/festival-prep.jpg',
} as const;

/** Helper builds consistent synced bookable service entries without boilerplate */
function srv(
  service_id: string,
  category_id: string,
  subcategory_id: string,
  service_name: string,
  service_description: string,
  image_url: string,
  included_items: string[],
  excluded_items: string[],
  estimated_duration_minutes: number,
  pricing_type: ServiceCatalogueRecord['pricing_type'],
  base_price: number,
  material_charge_type: ServiceCatalogueRecord['material_charge_type'],
  rating = 4.82,
  reviews_label = '4.2K+',
  service_area_ids = ALL_SOC,
  inspection_fee?: number
): ServiceCatalogueRecord {
  return {
    service_id,
    category_id,
    subcategory_id,
    service_name,
    service_description,
    image_url,
    included_items,
    excluded_items,
    estimated_duration_minutes,
    pricing_type,
    base_price,
    inspection_fee,
    tax_rate: 18,
    material_charge_type,
    cancellation_policy_id: category_id === 'cat_cleaning' ? 'pol_deep_clean_12h' : 'pol_standard_2h',
    service_area_ids,
    is_active: true,
    rating,
    reviews_label,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  };
}

/** Section 2.1: All 12 Main Categories + 3 Operator Catalogue Groups with Synced Images */
export const MOCK_SEED_CATEGORIES: ServiceCategoryRecord[] = [
  {
    category_id: 'cat_cleaning',
    category_name: 'Home Cleaning',
    category_description: 'Deep sanitization for apartments, villas, bathrooms, and kitchens.',
    category_icon_key: 'cleaning',
    image_url: IMG.cleaning,
    display_order: 1,
    is_active: true,
    promo_badge: 'Up to 60% off',
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_ac',
    category_name: 'AC Services',
    category_description: 'Foam jet servicing, deep clean, PCB repair, and installation.',
    category_icon_key: 'ac',
    image_url: IMG.ac,
    display_order: 2,
    is_active: true,
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_appliance',
    category_name: 'Appliance Repair',
    category_description: 'Fridge, washer, geyser, and RO purifier diagnostics & spare replacement.',
    category_icon_key: 'appliance',
    image_url: IMG.appliance,
    display_order: 3,
    is_active: true,
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_electrical',
    category_name: 'Electrical Services',
    category_description: 'Switchboard repair, fan mounting, wiring, MCB & inverter setup.',
    category_icon_key: 'electrical',
    image_url: IMG.electrical,
    display_order: 4,
    is_active: true,
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_plumbing',
    category_name: 'Plumbing Services',
    category_description: 'Faucets, flush valves, concealed pipe leak & drain unclogging.',
    category_icon_key: 'plumbing',
    image_url: IMG.plumbing,
    display_order: 5,
    is_active: true,
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_carpentry',
    category_name: 'Carpentry & Repairs',
    category_description: 'Door locks, modular hinges, furniture assembly & curtain drilling.',
    category_icon_key: 'carpentry',
    image_url: IMG.carpentry,
    display_order: 6,
    is_active: true,
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_painting',
    category_name: 'Painting & Renovation',
    category_description: 'Full-home repainting, wall texture touch-up & damp waterproofing.',
    category_icon_key: 'painting',
    image_url: IMG.painting,
    display_order: 7,
    is_active: true,
    promo_badge: 'Flat 15% off',
    society_ids: PRESTIGE_SOBHA,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_pest',
    category_name: 'Pest Control',
    category_description: 'Odourless gel & spray treatments for cockroach, termite & rodents.',
    category_icon_key: 'pest',
    image_url: IMG.pest,
    display_order: 8,
    is_active: true,
    society_ids: PRESTIGE_SOBHA,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_sofa',
    category_name: 'Sofa & Carpet Clean',
    category_description: 'Injection-extraction fabric shampooing for sofas, rugs & mattresses.',
    category_icon_key: 'sofa',
    image_url: IMG.sofa,
    display_order: 9,
    is_active: true,
    society_ids: PRESTIGE_SOBHA,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_packers',
    category_name: 'Packers & Movers',
    category_description: 'Safe society move-in, intercity shifting & mini-tempo logistics.',
    category_icon_key: 'movers',
    image_url: IMG.movers,
    display_order: 10,
    is_active: true,
    society_ids: ['soc_prestige', 'soc_godrej'],
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_improve',
    category_name: 'Home Improvement',
    category_description: 'Custom fixtures, false ceiling check & interior renovation consultation.',
    category_icon_key: 'improve',
    image_url: IMG.improve,
    display_order: 11,
    is_active: true,
    society_ids: PRESTIGE_SOBHA,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'cat_laundry',
    category_name: 'Laundry & Dry Clean',
    category_description: 'Doorstep pickup for wash-fold, steam press & delicate dry clean.',
    category_icon_key: 'laundry',
    image_url: IMG.laundry,
    display_order: 12,
    is_active: true,
    society_ids: ['soc_prestige'],
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'grp_instant',
    category_name: 'Instant Services',
    category_description: 'Verified on-campus technicians dispatched in 15 mins.',
    category_icon_key: 'instant',
    image_url: IMG.plumbing,
    display_order: 13,
    is_active: true,
    is_operator_group: true,
    promo_badge: '15m ⚡',
    society_ids: ALL_SOC,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'grp_legal',
    category_name: 'Rental & Legal',
    category_description: 'E-stamped rental agreements, tenant verification & biometric doorstep.',
    category_icon_key: 'legal',
    image_url: IMG.legal,
    display_order: 14,
    is_active: true,
    is_operator_group: true,
    society_ids: ['soc_prestige', 'soc_godrej'],
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
  {
    category_id: 'grp_festival',
    category_name: 'Festival Preparation',
    category_description: 'Deep clean + balcony string lights, torans & festive setup.',
    category_icon_key: 'festive',
    image_url: IMG.festive,
    display_order: 15,
    is_active: true,
    is_operator_group: true,
    society_ids: PRESTIGE_SOBHA,
    created_at: SEED_TS,
    updated_at: SEED_TS,
  },
];

/** Section 2.2: All Subcategories Synced with Category Photos */
export const MOCK_SEED_SUBCATEGORIES: ServiceSubcategoryRecord[] = [
  // Home Cleaning
  { subcategory_id: 'sub_cl_full', category_id: 'cat_cleaning', subcategory_name: 'Full Home Deep Cleaning', description: 'Floor scrubbing, rooms, fixtures & sanitization', image_url: IMG.cleaning, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_cl_bath', category_id: 'cat_cleaning', subcategory_name: 'Bathroom Cleaning', description: 'Hard-water descaling & grout disinfection', image_url: IMG.cleaning, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_cl_kitchen', category_id: 'cat_cleaning', subcategory_name: 'Kitchen Cleaning', description: 'Chimney filter, hob & cabinet degreasing', image_url: IMG.cleaning, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_cl_move', category_id: 'cat_cleaning', subcategory_name: 'Move-in / Move-out Cleaning', description: 'Vacant flat complete sanitization before handover', image_url: IMG.cleaning, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_cl_weekly', category_id: 'cat_cleaning', subcategory_name: 'Weekly / Routine Cleaning', description: 'Scheduled weekly upkeep crew', image_url: IMG.cleaning, is_active: true, display_order: 5 },

  // AC Services
  { subcategory_id: 'sub_ac_gen', category_id: 'cat_ac', subcategory_name: 'AC General Service', description: 'Filter wash, coil brush & cooling pressure test', image_url: IMG.ac, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_ac_deep', category_id: 'cat_ac', subcategory_name: 'AC Deep Cleaning', description: 'Foam-jet indoor & outdoor unit wash', image_url: IMG.ac, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_ac_rep', category_id: 'cat_ac', subcategory_name: 'AC Repair', description: 'Water leak, noise, PCB & compressor diagnostic', image_url: IMG.ac, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_ac_inst', category_id: 'cat_ac', subcategory_name: 'AC Installation', description: 'Split/window mounting & copper piping setup', image_url: IMG.ac, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_ac_uninst', category_id: 'cat_ac', subcategory_name: 'AC Uninstallation', description: 'Gas lock & safe bracket dismantling', image_url: IMG.ac, is_active: true, display_order: 5 },

  // Appliance Repair
  { subcategory_id: 'sub_app_fridge', category_id: 'cat_appliance', subcategory_name: 'Refrigerator Repair', description: 'Thermostat, cooling coil & gas refill check', image_url: IMG.appliance, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_app_wash', category_id: 'cat_appliance', subcategory_name: 'Washing Machine Repair', description: 'Front/top load drum, drain pump & spin fix', image_url: IMG.appliance, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_app_geyser', category_id: 'cat_appliance', subcategory_name: 'Geyser Repair', description: 'Heating element, thermostat & pressure valve check', image_url: IMG.appliance, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_app_ro', category_id: 'cat_appliance', subcategory_name: 'Water Purifier Service', description: 'TDS check, sediment & RO membrane service', image_url: IMG.appliance, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_app_other', category_id: 'cat_appliance', subcategory_name: 'Other Appliance Repair', description: 'Microwave, chimney motor & dishwasher inspection', image_url: IMG.appliance, is_active: true, display_order: 5 },

  // Electrical Services
  { subcategory_id: 'sub_el_switch', category_id: 'cat_electrical', subcategory_name: 'Switchboard Repair', description: 'Modular socket replacement & sparking fix', image_url: IMG.electrical, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_el_fan', category_id: 'cat_electrical', subcategory_name: 'Fan Installation / Repair', description: 'Ceiling/exhaust fan fitment & capacitor fix', image_url: IMG.electrical, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_el_light', category_id: 'cat_electrical', subcategory_name: 'Light Installation', description: 'Chandelier, false-ceiling LED & tubelight fitment', image_url: IMG.electrical, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_el_wire', category_id: 'cat_electrical', subcategory_name: 'Wiring Repair', description: 'Concealed short-circuit tracing & phase load balance', image_url: IMG.electrical, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_el_mcb', category_id: 'cat_electrical', subcategory_name: 'MCB / Inverter Support', description: 'MCB trip diagnosis & single/dual battery UPS link', image_url: IMG.electrical, is_active: true, display_order: 5 },

  // Plumbing Services
  { subcategory_id: 'sub_pl_tap', category_id: 'cat_plumbing', subcategory_name: 'Tap / Faucet Repair', description: 'Spindle replacement, angle cock & mixer fix', image_url: IMG.plumbing, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_pl_leak', category_id: 'cat_plumbing', subcategory_name: 'Pipe Leakage', description: 'UPVC/CPVC joint resealing & wall damp trace', image_url: IMG.plumbing, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_pl_drain', category_id: 'cat_plumbing', subcategory_name: 'Drainage / Blockage', description: 'Kitchen sink & balcony floor trap de-clogging', image_url: IMG.plumbing, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_pl_bath', category_id: 'cat_plumbing', subcategory_name: 'Bathroom Fittings', description: 'Flush cistern, health faucet & overhead shower setup', image_url: IMG.plumbing, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_pl_kitchen', category_id: 'cat_plumbing', subcategory_name: 'Kitchen Plumbing', description: 'Bottle trap, RO inlet tee & dishwasher outlet', image_url: IMG.plumbing, is_active: true, display_order: 5 },

  // Carpentry & Home Repairs
  { subcategory_id: 'sub_cp_lock', category_id: 'cat_carpentry', subcategory_name: 'Door / Lock Repair', description: 'Smart/mortise lock fitting & door alignment', image_url: IMG.carpentry, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_cp_furn', category_id: 'cat_carpentry', subcategory_name: 'Furniture Assembly', description: 'Bed, bookshelf, modular desk & dining assembly', image_url: IMG.carpentry, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_cp_hinge', category_id: 'cat_carpentry', subcategory_name: 'Cupboard / Hinge Repair', description: 'Soft-close hydraulic hinges & sliding channel fix', image_url: IMG.carpentry, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_cp_win', category_id: 'cat_carpentry', subcategory_name: 'Window Repair', description: 'UPVC sliding roller & mosquito mesh track repair', image_url: IMG.carpentry, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_cp_rod', category_id: 'cat_carpentry', subcategory_name: 'Curtain Rod Installation', description: 'Brackets, pelmet & blackout rod mounting', image_url: IMG.carpentry, is_active: true, display_order: 5 },
  { subcategory_id: 'sub_cp_drill', category_id: 'cat_carpentry', subcategory_name: 'Wall Drilling / Mounting', description: 'TV mount, heavy mirrors & kitchen racks', image_url: IMG.carpentry, is_active: true, display_order: 6 },

  // Painting & Renovation
  { subcategory_id: 'sub_pt_full', category_id: 'cat_painting', subcategory_name: 'Full Home Painting', description: 'Site survey, colour consult & dust-free painting', image_url: IMG.painting, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_pt_single', category_id: 'cat_painting', subcategory_name: 'Single Wall Painting', description: 'Accent texture or single feature wall', image_url: IMG.painting, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_pt_touch', category_id: 'cat_painting', subcategory_name: 'Touch-up Painting', description: 'Patchwork, nail hole putty & finish match', image_url: IMG.painting, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_pt_water', category_id: 'cat_painting', subcategory_name: 'Waterproofing', description: 'Anti-fungal exterior & bathroom seepage barrier', image_url: IMG.painting, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_pt_reno', category_id: 'cat_painting', subcategory_name: 'Home Renovation', description: 'Civil tiling, kitchen remodelling & quotation survey', image_url: IMG.painting, is_active: true, display_order: 5 },

  // Pest Control
  { subcategory_id: 'sub_ps_cockroach', category_id: 'cat_pest', subcategory_name: 'Cockroach Control', description: 'Gel baiting & crevice spray with 90-day warranty', image_url: IMG.pest, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_ps_termite', category_id: 'cat_pest', subcategory_name: 'Termite Control', description: 'Drill-fill-seal wooden frame barrier treatment', image_url: IMG.pest, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_ps_mosquito', category_id: 'cat_pest', subcategory_name: 'Mosquito Control', description: 'Balcony fogging & larvicide spray', image_url: IMG.pest, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_ps_rodent', category_id: 'cat_pest', subcategory_name: 'Rodent Control', description: 'Bait stations & entry sealing inspection', image_url: IMG.pest, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_ps_general', category_id: 'cat_pest', subcategory_name: 'General Pest Treatment', description: 'Full apartment combined perimeter barrier', image_url: IMG.pest, is_active: true, display_order: 5 },

  // Sofa & Carpet Cleaning
  { subcategory_id: 'sub_sf_sofa', category_id: 'cat_sofa', subcategory_name: 'Sofa Cleaning', description: '3/5/7-seater fabric shampoo & wet vacuuming', image_url: IMG.sofa, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_sf_carpet', category_id: 'cat_sofa', subcategory_name: 'Carpet Cleaning', description: 'Stain removal, pile brushing & germ extraction', image_url: IMG.sofa, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_sf_mattress', category_id: 'cat_sofa', subcategory_name: 'Mattress Cleaning', description: 'Dust-mite HEPA vacuuming & steam sanitizing', image_url: IMG.sofa, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_sf_chair', category_id: 'cat_sofa', subcategory_name: 'Chair Cleaning', description: 'Dining & ergonomic work chair upholstery clean', image_url: IMG.sofa, is_active: true, display_order: 4 },

  // Packers & Movers
  { subcategory_id: 'sub_pm_city', category_id: 'cat_packers', subcategory_name: 'Within-city Shifting', description: '3-layer bubble/corrugated packing & closed truck', image_url: IMG.movers, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_pm_inter', category_id: 'cat_packers', subcategory_name: 'Intercity Shifting', description: 'Insured household transport across cities', image_url: IMG.movers, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_pm_furn', category_id: 'cat_packers', subcategory_name: 'Furniture Shifting', description: 'Flat-to-flat movement within same society', image_url: IMG.movers, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_pm_load', category_id: 'cat_packers', subcategory_name: 'Loading / Unloading', description: 'Trained helpers with society lift clearance', image_url: IMG.movers, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_pm_tempo', category_id: 'cat_packers', subcategory_name: 'Mini-tempo Booking', description: 'On-demand Tata Ace / EV cargo carrier', image_url: IMG.movers, is_active: true, display_order: 5 },

  // Home Improvement
  { subcategory_id: 'sub_hi_minor', category_id: 'cat_improve', subcategory_name: 'Minor Repairs', description: 'Quick grouting, silicon sealing & beadwork', image_url: IMG.improve, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_hi_fix', category_id: 'cat_improve', subcategory_name: 'Fixture Installation', description: 'Bath accessories, smart bell & invisible grills', image_url: IMG.improve, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_hi_consult', category_id: 'cat_improve', subcategory_name: 'Home Improvement Consultation', description: 'Engineer site inspection & BOQ estimate', image_url: IMG.improve, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_hi_interior', category_id: 'cat_improve', subcategory_name: 'Interior Work Enquiry', description: 'Wardrobe, modular kitchen & TV console quote', image_url: IMG.improve, is_active: true, display_order: 4 },

  // Laundry & Dry Cleaning
  { subcategory_id: 'sub_ln_fold', category_id: 'cat_laundry', subcategory_name: 'Wash & Fold', description: 'Per-kg antiseptic wash & crisp folding', image_url: IMG.laundry, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_ln_iron', category_id: 'cat_laundry', subcategory_name: 'Wash & Iron', description: 'Fabric wash with steam press finish', image_url: IMG.laundry, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_ln_press', category_id: 'cat_laundry', subcategory_name: 'Ironing', description: 'Doorstep garment steam pressing batch', image_url: IMG.laundry, is_active: true, display_order: 3 },
  { subcategory_id: 'sub_ln_dry', category_id: 'cat_laundry', subcategory_name: 'Dry Cleaning', description: 'Silk saree, blazer, leather & curtain care', image_url: IMG.laundry, is_active: true, display_order: 4 },
  { subcategory_id: 'sub_ln_pick', category_id: 'cat_laundry', subcategory_name: 'Pickup & Delivery', description: '24-hour doorstep slot pickup & rack return', image_url: IMG.laundry, is_active: true, display_order: 5 },

  // Operator Groups Subcategories
  { subcategory_id: 'sub_in_plumb', category_id: 'grp_instant', subcategory_name: '15m Express Plumbing', description: 'On-campus urgent leak & flush rescue', image_url: IMG.plumbing, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_in_elec', category_id: 'grp_instant', subcategory_name: '15m Express Electrician', description: 'Power trip, fan & switchboard rescue', image_url: IMG.electrical, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_lg_rent', category_id: 'grp_legal', subcategory_name: 'Digital Rental Agreement', description: 'E-stamped agreement + biometric verification', image_url: IMG.legal, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_lg_kyc', category_id: 'grp_legal', subcategory_name: 'Tenant Police Verification', description: 'Online KYC & local station acknowledgement', image_url: IMG.legal, is_active: true, display_order: 2 },
  { subcategory_id: 'sub_fs_lights', category_id: 'grp_festival', subcategory_name: 'Festive Balcony & Lighting', description: 'Weatherproof warm string lights & hook install', image_url: IMG.festive, is_active: true, display_order: 1 },
  { subcategory_id: 'sub_fs_clean', category_id: 'grp_festival', subcategory_name: 'Pre-Festival Shine Pack', description: 'Express living room, kitchen & puja deep clean', image_url: IMG.festive, is_active: true, display_order: 2 },
];

/** Section 11: Cancellation Policies */
export const MOCK_CANCELLATION_POLICIES: CancellationPolicyRecord[] = [
  {
    cancellation_policy_id: 'pol_standard_2h',
    policy_name: 'Standard Free Cancel > 2h',
    free_cancellation_cutoff_hours: 2,
    cancellation_fee_type: 'FIXED',
    cancellation_fee_value: 99,
    refund_percentage: 100,
    policy_description: '100% free cancellation up to 2 hours before slot start. ₹99 late fee within 2 hours.',
    is_active: true,
  },
  {
    cancellation_policy_id: 'pol_deep_clean_12h',
    policy_name: 'Deep Clean Crew Cutoff 12h',
    free_cancellation_cutoff_hours: 12,
    cancellation_fee_type: 'PERCENTAGE',
    cancellation_fee_value: 15,
    refund_percentage: 85,
    policy_description: 'Free reschedule/cancel up to 12 hours prior. 15% crew mobilization fee afterwards.',
    is_active: true,
  },
];

/** Complete Synced Bookable Services Catalogue (Every Category & Subcategory Covered) */
export const MOCK_SEED_SERVICES: ServiceCatalogueRecord[] = [
  // 1. Home Cleaning
  srv('srv_cl_2bhk', 'cat_cleaning', 'sub_cl_full', 'Furnished 2BHK Deep Clean (Essential)', 'Mechanized scrubbing and germ-shield sanitization for occupied flats.', IMG.cleaning, ['All rooms floor scrubbing', '2 Bathrooms & Kitchen external', 'Fan, cobweb & balcony wash'], ['Inside occupied wardrobes', 'Exterior loft masonry'], 225, 'FIXED', 3379, 'INCLUDED', 4.78, '13.7K+'),
  srv('srv_cl_bath', 'cat_cleaning', 'sub_cl_bath', 'Hard-Water Bathroom Deep Clean', 'Restores tiles, glass partitions, chrome taps, and exhaust grilles.', IMG.cleaning, ['Hard-water stain removal', 'Tile grout scrub', 'Sanitization of WC & basin'], ['Cracked tile silicon refilling'], 60, 'FIXED', 449, 'INCLUDED', 4.89, '42.1K+'),
  srv('srv_cl_kitchen', 'cat_cleaning', 'sub_cl_kitchen', 'Kitchen Oil & Chimney Deep Clean', 'Hot-water degreasing for hob, backsplash, chimney filter & trolley tracks.', IMG.cleaning, ['Chimney baffle degreaser soak', 'Gas hob burners & countertop', 'Sink & loft exterior wipe'], ['Chimney motor PCB repair'], 95, 'FIXED', 899, 'INCLUDED', 4.82, '19.4K+'),
  srv('srv_cl_move', 'cat_cleaning', 'sub_cl_move', 'Empty Flat Move-In Sanitization', 'Pre-shift floor machine buffing, inside empty wardrobes, bath & kitchen scrub.', IMG.cleaning, ['Inside empty wardrobes & lofts', 'Balcony grill & window channels'], ['Wall paint stain scraping'], 240, 'STARTING_FROM', 2999, 'INCLUDED', 4.85, '8.2K+'),
  srv('srv_cl_weekly', 'cat_cleaning', 'sub_cl_weekly', 'Weekly 2-Bath + Kitchen Reset', 'Scheduled 2-member crew weekly hygiene reset for busy households.', IMG.cleaning, ['Washroom descaling', 'Kitchen slab, hob & floor mop'], ['Heavy loft/chimney dismantling'], 90, 'FIXED', 799, 'INCLUDED', 4.80, '6.1K+'),

  // 2. AC Services
  srv('srv_ac_general', 'cat_ac', 'sub_ac_gen', 'Split / Window AC General Service', 'Seasonal dust blow, filter wash, fin combing & thermostat airflow test.', IMG.ac, ['Indoor filter & louver wash', 'Cooling coil vacuum & airflow test'], ['Foam jet jacket wash', 'Gas refill'], 45, 'FIXED', 399, 'INCLUDED', 4.84, '18.5K+'),
  srv('srv_ac_foam', 'cat_ac', 'sub_ac_deep', 'Split AC Foam-Jet Deep Clean', 'Water-jacket mess-free high-pressure indoor coil and blower wash.', IMG.ac, ['Anti-rust foam coil clean', 'Drain pipe flush', 'Airflow & AMP check'], ['Refrigerant gas top-up', 'Outdoor bracket replacement'], 60, 'FIXED', 549, 'AS_PER_USAGE', 4.88, '31.2K+'),
  srv('srv_ac_repair', 'cat_ac', 'sub_ac_rep', 'AC No-Cooling / Water Leak Inspection', 'Certified HVAC diagnosis with itemised spare-part quote before repair.', IMG.ac, ['Gas pressure & leak test', 'PCB & capacitor check', 'Written estimate before repair'], ['Compressor/PCB spares (quoted)'], 45, 'INSPECTION_REQUIRED', 299, 'EXTRA', 4.76, '8.9K+', ALL_SOC, 299),
  srv('srv_ac_install', 'cat_ac', 'sub_ac_inst', 'Split AC Standard Installation', 'Precision core drilling, indoor plate levelling & outdoor condenser piping link.', IMG.ac, ['Indoor & outdoor unit mounting', 'Vacuuming & leak pressure test'], ['Extra copper pipe beyond 3m kit', 'Core masonry cutting'], 90, 'FIXED', 1499, 'EXTRA', 4.81, '5.4K+'),
  srv('srv_ac_uninst', 'cat_ac', 'sub_ac_uninst', 'Safe AC Gas-Lock Uninstallation', 'Pump-down refrigerant locking & damage-free indoor/outdoor unit removal.', IMG.ac, ['Refrigerant pump-down lock', 'Bracket dismantling & terminal tape'], ['Transportation to new location'], 45, 'FIXED', 699, 'INCLUDED', 4.87, '4.6K+'),

  // 3. Appliance Repair
  srv('srv_app_fridge', 'cat_appliance', 'sub_app_fridge', 'Single/Double Door Fridge Checkup', 'Defrost heater, relay, fan motor & door gasket cooling diagnostics.', IMG.appliance, ['Cooling coil & thermostat check', 'Itemised spare estimate if needed'], ['Compressor / gas refill spares'], 45, 'INSPECTION_REQUIRED', 249, 'EXTRA', 4.79, '6.7K+', ALL_SOC, 249),
  srv('srv_app_wash', 'cat_appliance', 'sub_app_wash', 'Front/Top-Load Washer Diagnostics', 'Drain pump unclogging, inlet solenoid valve, vibration & spin error check.', IMG.appliance, ['Error code diagnostics & drain test', 'Belt/inlet hose inspection'], ['Drum spider or PCB board cost'], 45, 'INSPECTION_REQUIRED', 249, 'EXTRA', 4.82, '9.1K+', ALL_SOC, 249),
  srv('srv_app_geyser', 'cat_appliance', 'sub_app_geyser', 'Geyser Heating & Thermostat Service', 'Thermal cut-off, heating coil descaling, and pressure safety valve check.', IMG.appliance, ['Coil continuity & element test', 'Tank sediment flush & safety valve check'], ['New heating rod / thermostat'], 40, 'INSPECTION_REQUIRED', 249, 'EXTRA', 4.83, '11.4K+', ALL_SOC, 249),
  srv('srv_app_ro', 'cat_appliance', 'sub_app_ro', 'RO + UV Water Purifier Complete Service', 'TDS calibration, sediment + pre-carbon filter housing clean & booster check.', IMG.appliance, ['Pre-filter cartridge clean', 'Raw vs pure water TDS report'], ['RO membrane / pump replacement'], 45, 'STARTING_FROM', 399, 'AS_PER_USAGE', 4.88, '14.3K+'),
  srv('srv_app_other', 'cat_appliance', 'sub_app_other', 'Microwave / Chimneys Repair Visit', 'Magnetron fuse check, turntable motor, or suction motor inspection.', IMG.appliance, ['Power load & component check', 'Written quote before spare swap'], ['Magnetron / motor spares'], 45, 'INSPECTION_REQUIRED', 199, 'EXTRA', 4.74, '3.2K+', ALL_SOC, 199),

  // 4. Electrical Services
  srv('srv_el_switch', 'cat_electrical', 'sub_el_switch', 'Switchboard & Socket Repair', 'Replace burnt modular switches, regulator knobs, or loose 16A geyser sockets.', IMG.electrical, ['Up to 2 sockets/switches replacement', 'Earthing & phase check'], ['Modular switch/plate hardware cost'], 30, 'STARTING_FROM', 149, 'AS_PER_USAGE', 4.86, '24.6K+'),
  srv('srv_el_fan', 'cat_electrical', 'sub_el_fan', 'Ceiling / Exhaust Fan Install & Fix', 'Silent capacitor replacement, mounting hook alignment, or new fan install.', IMG.electrical, ['Standard ceiling/BLDC fan mounting', 'Condenser check & speed test'], ['False ceiling drop-rod fabrication'], 40, 'FIXED', 249, 'EXTRA', 4.88, '15.2K+'),
  srv('srv_el_light', 'cat_electrical', 'sub_el_light', 'Wall Light / Chandelier Fitment', 'Safe installation of LED battens, false-ceiling spots & decorative sconces.', IMG.electrical, ['Up to 3 standard LED fixtures', 'Driver connection & insulation'], ['High ladder work above 12ft'], 45, 'STARTING_FROM', 199, 'EXTRA', 4.85, '9.8K+'),
  srv('srv_el_wire', 'cat_electrical', 'sub_el_wire', 'Concealed Wiring Fault Tracing', 'Megger insulation & neutral-fault tracing across bedroom/kitchen conduits.', IMG.electrical, ['Conduit load test & short-circuit isolate'], ['Masonry wall chasing / new wire'], 60, 'INSPECTION_REQUIRED', 199, 'EXTRA', 4.78, '4.1K+', ALL_SOC, 199),
  srv('srv_el_mcb', 'cat_electrical', 'sub_el_mcb', 'MCB Trip & Home Inverter Setup', 'DB box MCB/RCCB swap & single/double battery UPS backup connection.', IMG.electrical, ['DB breaker diagnostic', 'Inverter load bypass testing'], ['MCB / RCCB unit hardware'], 45, 'STARTING_FROM', 299, 'AS_PER_USAGE', 4.84, '6.5K+'),

  // 5. Plumbing Services
  srv('srv_pl_tap', 'cat_plumbing', 'sub_pl_tap', 'Tap, Mixer & Angle Valve Repair', 'Stop dripping quarter-turn spindles, aerators, and washbasin angle cocks.', IMG.plumbing, ['Spindle / washer swap', 'Teflon sealing & pressure leak check'], ['Jaquar/Kohler brass cartridges'], 30, 'STARTING_FROM', 149, 'AS_PER_USAGE', 4.91, '29.3K+'),
  srv('srv_pl_leak', 'cat_plumbing', 'sub_pl_leak', 'Exposed / Under-Sink Pipe Leak Fix', 'Seal bottle-trap joints, health faucet hoses & UPVC tee drips.', IMG.plumbing, ['Pipe joint tightening & silicon seal'], ['Concealed bathroom tile breaking'], 45, 'STARTING_FROM', 249, 'AS_PER_USAGE', 4.80, '8.7K+'),
  srv('srv_pl_drain', 'cat_plumbing', 'sub_pl_drain', 'Kitchen Sink & Floor Drain Unclog', 'Manual spring snake extraction & grease trap clearing without harsh acid.', IMG.plumbing, ['Sink trap clean & snake clearing', 'Odor check & flow verification'], ['Main shaft riser jetting'], 45, 'FIXED', 299, 'INCLUDED', 4.85, '17.4K+'),
  srv('srv_pl_bath', 'cat_plumbing', 'sub_pl_bath', 'Flush Cistern & Health Faucet Fitment', 'Concealed flush syphon adjustment, jet spray install & WC seat tighten.', IMG.plumbing, ['Jet spray/seat mounting', 'Dual-flush overflow tuning'], ['New syphon / cistern assembly'], 45, 'FIXED', 249, 'EXTRA', 4.83, '12.9K+'),
  srv('srv_pl_kitchen', 'cat_plumbing', 'sub_pl_kitchen', 'RO / Dishwasher Inlet-Outlet Tee Setup', 'Install 2-way bib tap splitter and dedicated waste drain collar.', IMG.plumbing, ['Teflon brass splitter fitment', 'Zero-leak pressure run'], ['Core stone sink hole drilling'], 45, 'FIXED', 349, 'AS_PER_USAGE', 4.86, '5.1K+'),

  // 6. Carpentry & Home Repairs
  srv('srv_cp_lock', 'cat_carpentry', 'sub_cp_lock', 'Door Lock, Latch & Smart Handle Fix', 'Mortise lock alignment, wooden/UPVC hinge screw-fix & balcony latch.', IMG.carpentry, ['Alignment, lubrication & latch tune-up'], ['New digital/mortise lock cylinder'], 45, 'FIXED', 299, 'EXTRA', 4.82, '7.5K+'),
  srv('srv_cp_furn', 'cat_carpentry', 'sub_cp_furn', 'Flat-Pack Furniture Assembly', 'Expert assembly for beds, bookshelves, study tables & TV units.', IMG.carpentry, ['Precision torque assembly & levelling'], ['Custom carpentry woodwork'], 90, 'STARTING_FROM', 499, 'INCLUDED', 4.89, '6.8K+'),
  srv('srv_cp_hinge', 'cat_carpentry', 'sub_cp_hinge', 'Wardrobe Channel & Soft-Close Hinge', 'Replace bent telescoping drawer runners & auto-close cabinet hinges.', IMG.carpentry, ['Door re-alignment & up to 2 hinge swaps'], ['Hinge/channel hardware'], 45, 'STARTING_FROM', 249, 'EXTRA', 4.81, '5.3K+'),
  srv('srv_cp_win', 'cat_carpentry', 'sub_cp_win', 'Sliding Window Roller & Mesh Fix', 'Lubricate tracks, swap worn UPVC/aluminium rollers & seal mosquito gaps.', IMG.carpentry, ['Track clean & 2 roller replacements'], ['Toughened glass replacement'], 50, 'STARTING_FROM', 349, 'EXTRA', 4.77, '3.9K+'),
  srv('srv_cp_rod', 'cat_carpentry', 'sub_cp_rod', 'Curtain Rod & Track Installation', 'Laser-levelled bracket drilling for blackout curtains across concrete lintels.', IMG.carpentry, ['Up to 2 window rod brackets fitted'], ['Curtain rod / eyelet accessories'], 45, 'FIXED', 299, 'EXTRA', 4.90, '10.1K+'),
  srv('srv_cp_drill', 'cat_carpentry', 'sub_cp_drill', 'TV Wall Mount, Mirror & Shelf Drilling', 'Hammer-drill masonry anchors for TVs up to 65", photo frames & racks.', IMG.carpentry, ['Stud/wall plug check & secure fitment'], ['Swivel TV mount bracket'], 45, 'STARTING_FROM', 249, 'EXTRA', 4.88, '14.2K+'),

  // 7. Painting & Renovation
  srv('srv_pt_full', 'cat_painting', 'sub_pt_full', 'Full Home Painting Laser Survey', 'Wall moisture check + exact sqft BOQ with Asian/Berger shade card.', IMG.painting, ['Digital laser area measurement', 'Itemised painting quotation'], ['Painting labour & paint billed on quote'], 45, 'QUOTATION', 0, 'INCLUDED', 4.86, '5.1K+', PRESTIGE_SOBHA),
  srv('srv_pt_single', 'cat_painting', 'sub_pt_single', '1 Accent / Feature Wall Painting', '2-coat royale matte/silk finish for a living or bedroom statement wall.', IMG.painting, ['Minor putty patch & 2 top coats', 'Floor masking & post-clean'], ['Wall dampness waterproofing base'], 180, 'STARTING_FROM', 1499, 'INCLUDED', 4.84, '3.4K+', PRESTIGE_SOBHA),
  srv('srv_pt_touch', 'cat_painting', 'sub_pt_touch', 'Move-Out Nail Hole Putty & Touch-Up', 'Quick putty filling & matched emulsion touch-up for rental handovers.', IMG.painting, ['Up to 25 nail holes & scuff cover'], ['Full room repaint'], 120, 'FIXED', 1299, 'INCLUDED', 4.81, '2.8K+', PRESTIGE_SOBHA),
  srv('srv_pt_water', 'cat_painting', 'sub_pt_water', 'Bathroom & Balcony Seepage Check', 'Thermal moisture meter scan + epoxy grout / Dr. Fixit barrier quote.', IMG.painting, ['Moisture source inspection & quote'], ['Tile removal civil plumbing'], 45, 'INSPECTION_REQUIRED', 199, 'EXTRA', 4.75, '1.9K+', PRESTIGE_SOBHA, 199),
  srv('srv_pt_reno', 'cat_painting', 'sub_pt_reno', 'Modular Kitchen & Tile Renovation', 'Architect site visit for granite slab, tiling & cabinet remodel quote.', IMG.painting, ['Engineer feasibility check & BOQ'], ['Civil & material execution'], 60, 'QUOTATION', 0, 'AS_PER_USAGE', 4.79, '1.2K+', PRESTIGE_SOBHA),

  // 8. Pest Control
  srv('srv_ps_cockroach', 'cat_pest', 'sub_ps_cockroach', 'Odourless Kitchen Cockroach Control', 'Safe Bayer gel & residual perimeter spray without vacating kitchen.', IMG.pest, ['Gel baiting in hinges & drains', '90-day free rework assurance'], ['Termite drill barrier'], 45, 'FIXED', 799, 'INCLUDED', 4.89, '16.2K+', PRESTIGE_SOBHA),
  srv('srv_ps_termite', 'cat_pest', 'sub_ps_termite', 'Anti-Termite Wood & Skirting Barrier', 'Precise drill-fill-seal chemical barrier along wardrobes & wooden frames.', IMG.pest, ['Imidacloprid injection & white cement seal', '1-year service warranty'], ['Replacement of rotten ply'], 120, 'STARTING_FROM', 2499, 'INCLUDED', 4.83, '4.5K+', PRESTIGE_SOBHA),
  srv('srv_ps_mosquito', 'cat_pest', 'sub_ps_mosquito', 'Balcony & Garden Mosquito Fogging', 'Low-odour cold ULV misting & balcony drain larvicide treatment.', IMG.pest, ['Living + balconies residual barrier'], ['Society basement common fogging'], 35, 'FIXED', 599, 'INCLUDED', 4.76, '2.9K+', PRESTIGE_SOBHA),
  srv('srv_ps_rodent', 'cat_pest', 'sub_ps_rodent', 'Humane Rodent Proofing & Entry Seal', 'Trace AC sleeve / shaft entry points + enclosed bait traps & steel mesh.', IMG.pest, ['Utility shaft gap inspection & traps'], ['Structural masonry closure'], 45, 'FIXED', 699, 'INCLUDED', 4.80, '2.1K+', PRESTIGE_SOBHA),
  srv('srv_ps_general', 'cat_pest', 'sub_ps_general', 'Complete 2BHK General Pest Shield', 'Combined crawling insect spray + kitchen cockroach gel for whole home.', IMG.pest, ['All bedrooms, bath, kitchen & balcony'], ['Bedbug heat treatment (extra)'], 75, 'FIXED', 1199, 'INCLUDED', 4.87, '9.6K+', PRESTIGE_SOBHA),

  // 9. Sofa & Carpet Cleaning
  srv('srv_sf_sofa', 'cat_sofa', 'sub_sf_sofa', '5-Seater Sofa Shampoo & Wet Vacuum', 'Deep dust extraction + gentle upholstery brushing + rapid-dry vacuuming.', IMG.sofa, ['HEPA dust extraction', 'Stain spot pre-treatment & shampoo'], ['Genuine leather tear mend'], 75, 'FIXED', 699, 'INCLUDED', 4.88, '12.0K+', PRESTIGE_SOBHA),
  srv('srv_sf_carpet', 'cat_sofa', 'sub_sf_carpet', 'Large Living Rug / Carpet Deep Wash', 'Injection-extraction rinse removing pet hair, stains & deep grit.', IMG.sofa, ['Pile vacuuming, shampoo & moisture extract'], ['Silk Persian fringe dye repair'], 60, 'FIXED', 549, 'INCLUDED', 4.83, '5.7K+', PRESTIGE_SOBHA),
  srv('srv_sf_mattress', 'cat_sofa', 'sub_sf_mattress', 'King Mattress Allergen & Steam Clean', 'Dual-sided HEPA dust-mite vacuum & steam sanitization + stain lightener.', IMG.sofa, ['Both sides UV-C / HEPA + shampoo extract'], ['Permanent ink/rust dye bleach'], 60, 'FIXED', 599, 'INCLUDED', 4.86, '7.3K+', PRESTIGE_SOBHA),
  srv('srv_sf_chair', 'cat_sofa', 'sub_sf_chair', 'Set of 4 Dining / Study Chairs Clean', 'Fabric/mesh cushion extraction cleaning with fast air-dry finish.', IMG.sofa, ['4 fabric chairs seat & backrest shampoo'], ['Wooden frame French polish'], 45, 'FIXED', 399, 'INCLUDED', 4.81, '3.4K+', PRESTIGE_SOBHA),

  // 10. Packers & Movers
  srv('srv_pm_city', 'cat_packers', 'sub_pm_city', 'Within-City Shifting Survey & Quote', 'Doorstep inventory audit with society lift pass & closed truck quote.', IMG.movers, ['Inventory check & fixed lump-sum quote'], ['AC uninstall (book in AC Services)'], 30, 'QUOTATION', 0, 'INCLUDED', 4.78, '3.9K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_pm_inter', 'cat_packers', 'sub_pm_inter', 'Insured Intercity Home Relocation', 'Multi-layer corrugated & foam packing with GPS sealed container estimate.', IMG.movers, ['Room-wise volume estimate & insurance'], ['State toll if special permit'], 35, 'QUOTATION', 0, 'INCLUDED', 4.74, '1.8K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_pm_furn', 'cat_packers', 'sub_pm_furn', 'Same-Society Flat-to-Flat Transfer', 'Shift furniture, fridge & wardrobes across towers with padded trolleys.', IMG.movers, ['Padded trolley crew + lift coordination'], ['Carpentry bed dismantling beyond 1'], 120, 'STARTING_FROM', 1499, 'INCLUDED', 4.85, '2.6K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_pm_load', 'cat_packers', 'sub_pm_load', '2 Verified Loading / Unloading Helpers', 'Dedicated uniformed crew for 2-hour boxed loading or unpacking.', IMG.movers, ['2 trained helpers for 2 hours'], ['Vehicle rental'], 120, 'FIXED', 999, 'INCLUDED', 4.80, '1.9K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_pm_tempo', 'cat_packers', 'sub_pm_tempo', 'Mini-Tempo Pickup + 1 Helper (Within 10km)', 'On-demand Tata Ace closed body pickup with driver + 1 helper.', IMG.movers, ['Driver + closed tempo + 1 loader'], ['Apartment carton packing boxes'], 120, 'STARTING_FROM', 1299, 'INCLUDED', 4.79, '2.2K+', ['soc_prestige', 'soc_godrej']),

  // 11. Home Improvement
  srv('srv_hi_minor', 'cat_improve', 'sub_hi_minor', 'Bathroom Epoxy Grouting & Silicon Seal', 'Replace blackened sink/tub silicon bead & waterproof floor tile gaps.', IMG.improve, ['Scrape old seal & re-apply anti-fungal silicon'], ['Broken tile relay'], 60, 'FIXED', 599, 'INCLUDED', 4.83, '3.1K+', PRESTIGE_SOBHA),
  srv('srv_hi_fix', 'cat_improve', 'sub_hi_fix', 'Balcony Pigeon Net / Invisible Grill Quote', 'Site balcony span measurement + sample tensile steel cable check.', IMG.improve, ['Exact balcony measurement & fixed BOQ'], ['Execution quoted per sqft'], 30, 'QUOTATION', 0, 'INCLUDED', 4.86, '4.8K+', PRESTIGE_SOBHA),
  srv('srv_hi_consult', 'cat_improve', 'sub_hi_consult', 'Home Improvement Engineer Consult', 'Site inspection for false ceiling modifications, lofts & utility setups.', IMG.improve, ['Measurement & feasibility BOQ'], ['Civil/material execution'], 45, 'INSPECTION_REQUIRED', 199, 'EXTRA', 4.75, '1.8K+', PRESTIGE_SOBHA, 199),
  srv('srv_hi_interior', 'cat_improve', 'sub_hi_interior', 'Modular Wardrobe & Loft Upgrade Quote', 'Carpenter engineer survey for hydraulic loft shutters & study units.', IMG.improve, ['3D laminate swatch check & quote'], ['Carpentry production billing'], 45, 'QUOTATION', 0, 'INCLUDED', 4.82, '2.3K+', PRESTIGE_SOBHA),

  // 12. Laundry & Dry Cleaning
  srv('srv_ln_fold', 'cat_laundry', 'sub_ln_fold', 'Antiseptic Wash & Fold (Up to 6 Kg)', 'Doorstep bag pickup, separate colour wash & neatly folded return.', IMG.laundry, ['Doorstep pickup & next-day delivery', 'Antiseptic rinse & soften'], ['Heavy blankets / silk sarees'], 1440, 'STARTING_FROM', 299, 'INCLUDED', 4.84, '5.2K+', ['soc_prestige']),
  srv('srv_ln_iron', 'cat_laundry', 'sub_ln_iron', 'Wash & Steam Iron (Up to 5 Kg Bundle)', 'Doorstep pickup & hanger/folded crisp return within 24 hours.', IMG.laundry, ['Pickup & drop at flat door', 'Hygienic wash + steam press'], ['Woollen dry clean'], 1440, 'STARTING_FROM', 399, 'INCLUDED', 4.85, '6.4K+', ['soc_prestige']),
  srv('srv_ln_press', 'cat_laundry', 'sub_ln_press', 'Steam Ironing Bundle (15 Garments)', 'Wrinkle-free industrial steam press with hanger option.', IMG.laundry, ['15 shirts/trousers/kurtas pressed'], ['Heavy embellished sarees'], 720, 'FIXED', 199, 'INCLUDED', 4.87, '7.1K+', ['soc_prestige']),
  srv('srv_ln_dry', 'cat_laundry', 'sub_ln_dry', 'Blazer, Silk Saree & Curtain Dry Clean', 'Solvent-safe gentle spot stain lift & breathable garment cover return.', IMG.laundry, ['Per-piece delicate care (starts ₹199)'], ['Embroidery alteration'], 2880, 'STARTING_FROM', 249, 'INCLUDED', 4.89, '4.0K+', ['soc_prestige']),
  srv('srv_ln_pick', 'cat_laundry', 'sub_ln_pick', 'Curtain Uninstall + Dry Clean + Re-Hang', 'Complete curtain care: team unhooks, dry cleans & re-hangs crease-free.', IMG.laundry, ['Take-down, clean & re-hanging'], ['Broken rod hardware'], 2880, 'STARTING_FROM', 699, 'INCLUDED', 4.88, '2.9K+', ['soc_prestige']),

  // 13–15. Operator Special Groups
  srv('srv_in_plumb', 'grp_instant', 'sub_in_plumb', '15m Urgent Plumbing Rescue', 'On-campus maintenance technician at your flat within 15 minutes.', IMG.plumbing, ['Immediate shutoff & leak stabilization', 'Standard washer fix'], ['Major concealed masonry rework'], 30, 'STARTING_FROM', 149, 'AS_PER_USAGE', 4.92, '18.1K+'),
  srv('srv_in_elec', 'grp_instant', 'sub_in_elec', '15m Power Trip / Electrician Dispatch', 'Emergency MCB restoration, inverter bypass & burning smell isolation.', IMG.electrical, ['15-min doorstep arrival', 'DB load check & live wire safety'], ['Full flat conduit rewiring'], 30, 'STARTING_FROM', 149, 'AS_PER_USAGE', 4.90, '16.5K+'),
  srv('srv_lg_rent', 'grp_legal', 'sub_lg_rent', 'Biometric Rental Agreement + E-Stamp', 'Legal drafting & doorstep Aadhaar biometric registration at flat.', IMG.legal, ['Govt e-stamp duty handling', 'Legal clause drafting & courier'], ['State stamp value above ₹500'], 45, 'STARTING_FROM', 899, 'INCLUDED', 4.85, '4.3K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_lg_kyc', 'grp_legal', 'sub_lg_kyc', 'Tenant Verification & Society NOC Pack', 'Digital background KYC + local police verification filing at doorstep.', IMG.legal, ['Document upload & verification receipt'], ['Foreign FRRO physical escort'], 35, 'FIXED', 599, 'INCLUDED', 4.82, '2.4K+', ['soc_prestige', 'soc_godrej']),
  srv('srv_fs_lights', 'grp_festival', 'sub_fs_lights', 'Balcony Festive Lights & Hook Setup', 'Safe waterproof string-light rigging across railings & foyer.', IMG.festive, ['Clip/hook installation', 'RCD outdoor socket test'], ['Lights hardware if self-supplied'], 60, 'FIXED', 499, 'EXTRA', 4.91, '2.7K+', PRESTIGE_SOBHA),
  srv('srv_fs_clean', 'grp_festival', 'sub_fs_clean', 'Express Festival Guest-Ready Shine', 'Living room sofa dry-vacuum, balcony floor scrub & kitchen polish.', IMG.festive, ['Living area + foyer + kitchen express crew'], ['Full bedroom inside closets'], 150, 'FIXED', 1499, 'INCLUDED', 4.88, '3.5K+', PRESTIGE_SOBHA),
];

/** Section 13: Coupons & Offers */
export const MOCK_SEED_COUPONS: OfferCouponRecord[] = [
  {
    offer_id: 'off_clean10',
    offer_name: 'First Booking Cleaning Perk',
    description: '10% off up to ₹350 on Home Cleaning, Sofa & Pest Control',
    coupon_code: 'NEWCLEAN10',
    discount_type: 'PERCENTAGE',
    discount_value: 10,
    minimum_order_value: 399,
    maximum_discount: 350,
    valid_from: '2026-01-01',
    valid_until: '2027-12-31',
    applicable_category_ids: ['cat_cleaning', 'cat_sofa', 'cat_pest'],
    society_ids: ALL_SOC,
    usage_limit: 5000,
    used_count: 1420,
    per_resident_limit: 2,
    offer_status: 'ACTIVE',
  },
  {
    offer_id: 'off_clean200',
    offer_name: 'Flat ₹200 Deep Clean Saver',
    description: 'Instant ₹200 off on orders ₹899 or above',
    coupon_code: 'NEWCLEAN200',
    discount_type: 'FIXED',
    discount_value: 200,
    minimum_order_value: 899,
    maximum_discount: 200,
    valid_from: '2026-01-01',
    valid_until: '2027-12-31',
    applicable_category_ids: ['cat_cleaning', 'cat_painting', 'cat_pest'],
    society_ids: ALL_SOC,
    usage_limit: 2000,
    used_count: 680,
    per_resident_limit: 1,
    offer_status: 'ACTIVE',
  },
  {
    offer_id: 'off_society15',
    offer_name: 'Resident VIP Privilege',
    description: '15% off (max ₹500) across all verified society services',
    coupon_code: 'SOCIETY15',
    discount_type: 'PERCENTAGE',
    discount_value: 15,
    minimum_order_value: 299,
    maximum_discount: 500,
    valid_from: '2026-01-01',
    valid_until: '2027-12-31',
    society_ids: ALL_SOC,
    usage_limit: 10000,
    used_count: 2310,
    per_resident_limit: 5,
    offer_status: 'ACTIVE',
  },
  {
    offer_id: 'off_expired_demo',
    offer_name: 'Expired Monsoon Coupon (Test Validation)',
    description: 'Expired coupon to demonstrate server validation rejection',
    coupon_code: 'OLDMONSOON',
    discount_type: 'FIXED',
    discount_value: 150,
    minimum_order_value: 199,
    valid_from: '2025-06-01',
    valid_until: '2025-09-30',
    usage_limit: 500,
    used_count: 500,
    per_resident_limit: 1,
    offer_status: 'EXPIRED',
  },
];

/** Section 7: Verified & Pending Service Providers */
export const MOCK_SEED_PROVIDERS: ServiceProviderRecord[] = [
  {
    provider_id: 'prv_kishore',
    provider_name: 'Kishore Verma',
    provider_type: 'INTERNAL_TEAM',
    phone_number: '+91 98451 22019',
    service_category_ids: ['cat_plumbing', 'cat_electrical', 'cat_appliance', 'grp_instant'],
    service_area_ids: ALL_SOC,
    society_ids: ['soc_prestige', 'soc_sobha'],
    verification_status: 'VERIFIED',
    availability_status: 'AVAILABLE',
    rating: 4.9,
    is_active: true,
  },
  {
    provider_id: 'prv_arjun_cool',
    provider_name: 'Arjun CoolCare Techs',
    provider_type: 'COMPANY',
    phone_number: '+91 99012 44810',
    service_category_ids: ['cat_ac', 'cat_appliance'],
    service_area_ids: ALL_SOC,
    society_ids: ALL_SOC,
    verification_status: 'VERIFIED',
    availability_status: 'AVAILABLE',
    rating: 4.82,
    is_active: true,
  },
  {
    provider_id: 'prv_sparkclean',
    provider_name: 'SparkClean Pro Crew',
    provider_type: 'COMPANY',
    phone_number: '+91 98804 71200',
    service_category_ids: ['cat_cleaning', 'cat_sofa', 'cat_pest', 'cat_painting', 'grp_festival'],
    service_area_ids: PRESTIGE_SOBHA,
    society_ids: PRESTIGE_SOBHA,
    verification_status: 'VERIFIED',
    availability_status: 'AVAILABLE',
    rating: 4.78,
    is_active: true,
  },
  {
    provider_id: 'prv_manoj_carp',
    provider_name: 'Manoj Vishwakarma',
    provider_type: 'INDIVIDUAL',
    phone_number: '+91 97400 88211',
    service_category_ids: ['cat_carpentry', 'cat_improve', 'grp_festival'],
    service_area_ids: ALL_SOC,
    verification_status: 'PENDING',
    availability_status: 'OFFLINE',
    rating: 4.65,
    is_active: false,
  },
];

/** Section 6: Date & Time Slots across Today / Tomorrow / Next Days */
export function buildSeedSlots(baseDate = '2026-12-03'): ServiceSlotRecord[] {
  const days = [baseDate, '2026-12-04', '2026-12-05'];
  const windows = [
    { start: '09:00 AM', end: '11:00 AM' },
    { start: '11:30 AM', end: '01:30 PM' },
    { start: '03:00 PM', end: '05:00 PM' },
    { start: '06:00 PM', end: '08:00 PM' },
  ];

  const slots: ServiceSlotRecord[] = [];
  days.forEach((d, dIdx) => {
    windows.forEach((w, wIdx) => {
      const isFullDemo = dIdx === 0 && wIdx === 0;
      const isBlockedDemo = dIdx === 2 && wIdx === 3;
      slots.push({
        slot_id: `slot_${d}_${wIdx + 1}`,
        service_area_id: 'soc_prestige',
        slot_date: d,
        start_time: w.start,
        end_time: w.end,
        capacity: 4,
        booked_count: isFullDemo ? 4 : wIdx === 1 ? 2 : 1,
        slot_status: isBlockedDemo ? 'BLOCKED' : isFullDemo ? 'FULL' : 'OPEN',
        blackout_reason: isBlockedDemo ? 'Society DG Maintenance Shutdown' : undefined,
      });
    });
  });
  return slots;
}

export const MOCK_SEED_SLOTS: ServiceSlotRecord[] = buildSeedSlots();

/** Seed Bookings */
export const MOCK_SEED_BOOKINGS: ServiceBookingEntity[] = [
  {
    booking_id: 'bk_8412',
    booking_reference: 'SRV-8412',
    idempotency_key: 'idem_seed_8412',
    resident_id: 'res_suriya',
    resident_name: 'Suriya K',
    resident_phone: '+91 98765 43210',
    society_id: 'soc_prestige',
    society_name: 'Prestige Lakeside Habitat',
    flat_id: 'flat_1204',
    flat_number: 'Tower 2 - Flat 1204',
    service_address: 'Tower 2 - Flat 1204, Prestige Lakeside Habitat, Whitefield, Bengaluru',
    access_instructions: 'Ring bell once; park two-wheeler in B1 visitor bay.',
    service_id: 'srv_ac_repair',
    service_name: 'AC No-Cooling / Water Leak Inspection',
    category_id: 'cat_ac',
    subcategory_id: 'sub_ac_rep',
    pricing_type: 'INSPECTION_REQUIRED',
    issue_type: 'Master Bedroom Split AC Dripping Water',
    issue_description: 'Water dripping continuously below indoor blower since last night.',
    preferred_date: '2026-12-03',
    preferred_slot_id: 'slot_2026-12-03_3',
    preferred_slot_label: '03:00 PM – 05:00 PM',
    confirmed_slot_id: 'slot_2026-12-03_3',
    confirmed_slot_label: '03:00 PM – 05:00 PM',
    booking_status: 'QUOTE_PENDING',
    provider_id: 'prv_arjun_cool',
    quote_id: 'qt_8412',
    payment_id: 'pay_8412',
    payment_status: 'SUCCESS',
    base_amount: 299,
    discount_amount: 0,
    tax_amount: 54,
    inspection_fee: 299,
    additional_amount: 0,
    payable_amount: 353,
    status_history: [
      { audit_id: 'aud_1', booking_id: 'bk_8412', actor_id: 'res_suriya', actor_role: 'RESIDENT', previous_status: null, new_status: 'CONFIRMED', reason: 'Inspection fee paid via UPI', timestamp: '2026-12-03T10:15:00+05:30' },
      { audit_id: 'aud_2', booking_id: 'bk_8412', actor_id: 'prv_arjun_cool', actor_role: 'PROVIDER', previous_status: 'PROVIDER_ASSIGNED', new_status: 'PROVIDER_ACCEPTED', reason: 'Technician accepted slot', timestamp: '2026-12-03T10:32:00+05:30' },
      { audit_id: 'aud_3', booking_id: 'bk_8412', actor_id: 'grd_ratan', actor_role: 'SECURITY', previous_status: 'PROVIDER_ON_THE_WAY', new_status: 'PROVIDER_ARRIVED', reason: 'Gate 1 verified check-in', timestamp: '2026-12-03T15:04:00+05:30' },
      { audit_id: 'aud_4', booking_id: 'bk_8412', actor_id: 'prv_arjun_cool', actor_role: 'PROVIDER', previous_status: 'PROVIDER_ARRIVED', new_status: 'QUOTE_PENDING', reason: 'Submitted drain pan + gas top-up quote', timestamp: '2026-12-03T15:18:00+05:30' },
    ],
    created_at: '2026-12-03T10:15:00+05:30',
    updated_at: '2026-12-03T15:18:00+05:30',
  },
  {
    booking_id: 'bk_7904',
    booking_reference: 'SRV-7904',
    idempotency_key: 'idem_seed_7904',
    resident_id: 'res_suriya',
    resident_name: 'Suriya K',
    resident_phone: '+91 98765 43210',
    society_id: 'soc_prestige',
    society_name: 'Prestige Lakeside Habitat',
    flat_id: 'flat_1204',
    flat_number: 'Tower 2 - Flat 1204',
    service_address: 'Tower 2 - Flat 1204, Prestige Lakeside Habitat, Whitefield, Bengaluru',
    service_id: 'srv_cl_bath',
    service_name: 'Hard-Water Bathroom Deep Clean',
    category_id: 'cat_cleaning',
    subcategory_id: 'sub_cl_bath',
    pricing_type: 'FIXED',
    preferred_date: '2026-11-24',
    preferred_slot_id: 'slot_2026-11-24_1',
    preferred_slot_label: '10:00 AM – 11:00 AM',
    confirmed_slot_id: 'slot_2026-11-24_1',
    confirmed_slot_label: '10:00 AM – 11:00 AM',
    booking_status: 'COMPLETED',
    provider_id: 'prv_sparkclean',
    payment_id: 'pay_7904',
    payment_status: 'SUCCESS',
    coupon_code: 'NEWCLEAN10',
    base_amount: 449,
    discount_amount: 45,
    tax_amount: 73,
    inspection_fee: 0,
    additional_amount: 0,
    payable_amount: 477,
    completion_summary: 'Descaled 2 bathroom partitions, glass enclosure & brushed chrome mixers.',
    status_history: [
      { audit_id: 'aud_71', booking_id: 'bk_7904', actor_id: 'res_suriya', actor_role: 'RESIDENT', previous_status: null, new_status: 'CONFIRMED', reason: 'Paid via PhonePe UPI', timestamp: '2026-11-23T18:10:00+05:30' },
      { audit_id: 'aud_72', booking_id: 'bk_7904', actor_id: 'res_suriya', actor_role: 'RESIDENT', previous_status: 'COMPLETION_PENDING', new_status: 'COMPLETED', reason: 'Resident confirmed work completion', timestamp: '2026-11-24T11:12:00+05:30' },
    ],
    created_at: '2026-11-23T18:10:00+05:30',
    updated_at: '2026-11-24T11:12:00+05:30',
  },
];

export const MOCK_SEED_QUOTES: ServiceQuoteRecord[] = [
  {
    quote_id: 'qt_8412',
    booking_id: 'bk_8412',
    provider_id: 'prv_arjun_cool',
    inspection_fee: 299,
    labour_charge: 450,
    material_items: [
      { item_name: 'Drain Hose Connector & Foam Insulation', quantity: 1, unit_price: 220 },
      { item_name: 'R32 Refrigerant Pressure Top-up (400g)', quantity: 1, unit_price: 680 },
    ],
    discount: 100,
    tax_amount: 225,
    total_amount: 1475,
    quote_status: 'SENT',
    notes: 'Choked indoor drain tray + slight low suction pressure detected during check.',
  },
];

export const MOCK_SEED_PAYMENTS: ServicePaymentRecord[] = [
  {
    payment_id: 'pay_8412',
    booking_id: 'bk_8412',
    resident_id: 'res_suriya',
    amount: 299,
    discount_amount: 0,
    tax_amount: 54,
    payable_amount: 353,
    payment_method: 'UPI',
    gateway_reference: 'UPI-66421901',
    payment_status: 'SUCCESS',
    paid_at: '2026-12-03T10:15:10+05:30',
    receipt_url: 'receipt://SRV-8412',
  },
  {
    payment_id: 'pay_7904',
    booking_id: 'bk_7904',
    resident_id: 'res_suriya',
    amount: 449,
    discount_amount: 45,
    tax_amount: 73,
    payable_amount: 477,
    payment_method: 'UPI',
    gateway_reference: 'UPI-55209184',
    payment_status: 'SUCCESS',
    paid_at: '2026-11-23T18:10:05+05:30',
    receipt_url: 'receipt://SRV-7904',
  },
];

export const MOCK_SEED_ASSIGNMENTS: ProviderAssignmentRecord[] = [
  {
    assignment_id: 'asg_8412',
    booking_id: 'bk_8412',
    provider_id: 'prv_arjun_cool',
    assigned_by: 'adm_ops',
    assigned_at: '2026-12-03T10:20:00+05:30',
    provider_response: 'ACCEPTED',
    response_at: '2026-12-03T10:32:00+05:30',
    reassignment_count: 0,
  },
];

export const MOCK_SEED_GATE_VISITS: ServiceGateVisitRecord[] = [
  {
    visit_id: 'vis_srv_8412',
    booking_id: 'bk_8412',
    booking_reference: 'SRV-8412',
    society_id: 'soc_prestige',
    flat_id: 'flat_1204',
    flat_number: 'Tower 2 - Flat 1204',
    provider_id: 'prv_arjun_cool',
    provider_name: 'Arjun CoolCare Techs',
    provider_phone: '+91 99012 44810',
    expected_visit_date: '2026-12-03',
    expected_arrival_window: '03:00 PM – 05:00 PM',
    authorisation_status: 'APPROVED',
    gate_entry_status: 'CHECKED_IN',
    check_in_time: '03:04 PM',
    verified_by_guard_id: 'grd_ratan',
  },
];

export const MOCK_SEED_NOTIFICATIONS: ServiceNotificationEvent[] = [
  {
    event_id: 'evt_01',
    event_type: 'QUOTE_SUBMITTED',
    recipient_id: 'res_suriya',
    recipient_role: 'RESIDENT',
    booking_id: 'bk_8412',
    title: 'Quotation Awaiting Approval (#SRV-8412)',
    message: 'Arjun CoolCare Techs submitted an itemised quote of ₹1,475 for AC repair.',
    delivery_channel: 'IN_APP',
    delivery_status: 'DELIVERED',
    created_at: '2026-12-03T15:18:00+05:30',
    delivered_at: '2026-12-03T15:18:01+05:30',
  },
  {
    event_id: 'evt_02',
    event_type: 'REVIEW_REMINDER',
    recipient_id: 'res_suriya',
    recipient_role: 'RESIDENT',
    booking_id: 'bk_7904',
    title: 'Share feedback for SRV-7904',
    message: 'How was your Hard-Water Bathroom Deep Clean by SparkClean Pro Crew?',
    delivery_channel: 'IN_APP',
    delivery_status: 'DELIVERED',
    created_at: '2026-11-24T12:00:00+05:30',
    delivered_at: '2026-11-24T12:00:01+05:30',
    read_at: '2026-11-24T14:30:00+05:30',
  },
];

export const MOCK_SEED_REVIEWS: ServiceReviewRecord[] = [];
export const MOCK_SEED_COMPLAINTS: ServiceComplaintRecord[] = [];
export const MOCK_SEED_ADMIN_LOGS: AdminAuditLogEntry[] = [
  {
    audit_id: 'adm_log_01',
    actor_id: 'adm_ops',
    actor_role: 'ADMIN',
    action: 'CONFIGURE_SOCIETY_CATALOGUE',
    entity_type: 'ServiceCategory',
    entity_id: 'cat_cleaning',
    old_value: 'disabled',
    new_value: 'active_all_societies',
    reason: 'Enabled verified cleaning partners across Whitefield & Devanahalli',
    timestamp: '2026-12-01T09:05:00+05:30',
  },
];
