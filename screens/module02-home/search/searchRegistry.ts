import { SAMPLE_ACTIVITIES } from '../ActivityTimelineScreen';
import { USER_FLATS, type FlatEntity } from '../MultiFlatSelectorSheet';
import { SAMPLE_VISITORS, type VisitorRecord } from '../../module03-gate/GateOverviewScreen';
import {
  SAMPLE_HOUSEHOLD_STAFF,
  type DomesticStaffMember,
} from '../../module04-staff/StaffDashboardScreen';
import {
  DIRECTORY_CATEGORIES,
  DIRECTORY_STAFF_CARDS,
} from '../../module04-staff/CommunityStaffDirectoryScreen';
import { EXPRESS_CATALOG } from '../../module06-tickets/ExpressServicesScreen';
import { SAMPLE_TICKETS, type MaintenanceTicket } from '../../module06-tickets/ticketData';
import { INITIAL_BOOKINGS, type ServiceBookingRecord } from '../../module06-tickets/home-services/homeServicesData';
import {
  MOCK_SEED_CATEGORIES,
  MOCK_SEED_SERVICES,
  MOCK_SEED_SUBCATEGORIES,
} from '../../module06-tickets/home-services/mockSeedData';
import { resolveServiceImageUrl } from '../../module06-tickets/home-services/ServiceImageThumb';
import type {
  ServiceCatalogueRecord,
  ServiceCategoryRecord,
  ServiceSubcategoryRecord,
} from '../../module06-tickets/home-services/schema';
import { INITIAL_HOUSEHOLD_MEMBERS } from '../../module07-settings/HouseholdMembersScreen';
import { INITIAL_AMENITIES, INITIAL_CLASSES } from '../../module08-society/AmenityBookingScreen';
import { INTERCOM_CONTACTS } from '../../module08-society/IntercomDirectoryScreen';
import { SAMPLE_NOTICES } from '../../module08-society/noticesData';
import { SAMPLE_RECEIVED_PASSES, type VisitPassRecord } from '../../module08-society/visitPassData';
import {
  SAMPLE_MARKETPLACE_ITEMS,
  type MarketplaceItem,
} from '../../module09-marketplace/MarketplaceHubScreen';
import { HELPLINES } from '../../module10-emergency/EmergencyHelplinesScreen';
import { INITIAL_VEHICLES } from '../../module11-household/VehicleRegistryScreen';
import type { SearchDomainIconKey } from './SearchModule3DGraphics';
import type { SearchableRecord } from './searchTypes';

export interface SearchRegistryInput {
  activeFlat?: FlatEntity;
  tickets?: MaintenanceTicket[];
  marketplaceItems?: MarketplaceItem[];
  serviceBookings?: ServiceBookingRecord[];
  serviceCategories?: ServiceCategoryRecord[];
  serviceSubcategories?: ServiceSubcategoryRecord[];
  serviceCatalog?: ServiceCatalogueRecord[];
  visitors?: VisitorRecord[];
  staffMembers?: DomesticStaffMember[];
  visitPasses?: VisitPassRecord[];
}

function mapServiceCategoryIconKey(categoryId: string): SearchDomainIconKey {
  if (categoryId.includes('plumb')) return 'plumbing';
  if (categoryId.includes('elect') || categoryId.includes('ac') || categoryId.includes('app')) {
    return 'electrical';
  }
  if (categoryId.includes('carp') || categoryId.includes('improve')) return 'carpentry';
  if (categoryId.includes('paint')) return 'painting';
  if (categoryId.includes('pack')) return 'packers';
  if (categoryId.includes('legal')) return 'legal';
  if (categoryId.includes('clean') || categoryId.includes('sofa') || categoryId.includes('pest')) {
    return 'cleaning';
  }
  return 'services';
}

function mapStaffIconKey(role: string): SearchDomainIconKey {
  const lower = role.toLowerCase();
  if (lower.includes('cook')) return 'cook';
  if (lower.includes('maid') || lower.includes('clean')) return 'maid';
  if (lower.includes('driver')) return 'driver';
  return 'staff';
}

function formatServiceBadgePrice(srv: ServiceCatalogueRecord): {
  priceText: string;
  badgeText: string;
} {
  if (srv.pricing_type === 'QUOTATION') {
    return { priceText: 'Quote', badgeText: 'Free Survey' };
  }
  if (srv.pricing_type === 'INSPECTION_REQUIRED') {
    return {
      priceText: srv.inspection_fee ? `₹${srv.inspection_fee}` : 'Inspect',
      badgeText: 'Inspection',
    };
  }
  if (srv.pricing_type === 'STARTING_FROM') {
    return {
      priceText: srv.base_price ? `Starts ₹${srv.base_price.toLocaleString('en-IN')}` : 'Custom',
      badgeText: 'Package',
    };
  }
  return {
    priceText: srv.base_price ? `₹${srv.base_price.toLocaleString('en-IN')}` : 'Fixed',
    badgeText: srv.category_id === 'grp_instant' ? '15m Express' : 'Fixed Rate',
  };
}

/**
 * Aggregates live state + module catalogs across all 11 Hunt Lockdoor modules
 * into a unified, deduplicated searchable index.
 */
export function buildUnifiedSearchRegistry(input: SearchRegistryInput = {}): SearchableRecord[] {
  const records: SearchableRecord[] = [];
  const activeFlat = input.activeFlat ?? USER_FLATS[0];
  const tickets = input.tickets ?? SAMPLE_TICKETS;
  const marketplaceItems = input.marketplaceItems ?? SAMPLE_MARKETPLACE_ITEMS;
  const serviceBookings = input.serviceBookings ?? INITIAL_BOOKINGS;
  const serviceCategories = input.serviceCategories ?? MOCK_SEED_CATEGORIES;
  const serviceSubcategories = input.serviceSubcategories ?? MOCK_SEED_SUBCATEGORIES;
  const serviceCatalog = input.serviceCatalog ?? MOCK_SEED_SERVICES;
  const visitors = input.visitors ?? SAMPLE_VISITORS;
  const staffMembers = input.staffMembers ?? SAMPLE_HOUSEHOLD_STAFF;
  const visitPasses = input.visitPasses ?? SAMPLE_RECEIVED_PASSES;

  const categoryNameById = new Map<string, string>();
  serviceCategories.forEach((cat) => categoryNameById.set(cat.category_id, cat.category_name));

  const subNameById = new Map<string, string>();
  serviceSubcategories.forEach((sub) => subNameById.set(sub.subcategory_id, sub.subcategory_name));

  // 1. MODULE 06B: 15 Home Service Categories + 60+ Synced Services + Bookings
  serviceCategories.forEach((cat) => {
    records.push({
      id: `srvcat_${cat.category_id}`,
      scope: 'Services',
      groupLabel: 'Services',
      title: cat.category_name,
      subtitle: cat.category_description,
      keywords: [
        cat.category_name,
        cat.category_description,
        'home service',
        'category',
        cat.category_id,
      ],
      badgeText: cat.category_id === 'grp_instant' ? '15m Hub' : 'Category',
      badgeTone: 'emerald',
      actionLabel: 'Browse',
      iconKey: mapServiceCategoryIconKey(cat.category_id),
      imageUrl: cat.image_url || resolveServiceImageUrl(cat.category_id),
      priorityWeight: cat.is_operator_group ? 16 : 20,
      navigation: {
        type: 'service_category',
        categoryId: cat.category_id,
        title: cat.category_name,
      },
    });
  });

  serviceCatalog
    .filter((srv) => srv.is_active)
    .forEach((srv) => {
      const catName = categoryNameById.get(srv.category_id) ?? 'Home Services';
      const subName = subNameById.get(srv.subcategory_id) ?? '';
      const pricing = formatServiceBadgePrice(srv);
      records.push({
        id: `srv_${srv.service_id}`,
        scope: 'Services',
        groupLabel: 'Services',
        title: srv.service_name,
        subtitle: `${catName}${subName ? ` • ${subName}` : ''} • ${srv.service_description}`,
        keywords: [
          srv.service_name,
          srv.service_description,
          catName,
          subName,
          ...(srv.included_items || []),
          srv.category_id,
        ],
        badgeText: pricing.badgeText,
        badgeTone: srv.pricing_type === 'INSPECTION_REQUIRED' ? 'amber' : 'emerald',
        actionLabel: 'View Plan',
        priceText: pricing.priceText,
        iconKey: mapServiceCategoryIconKey(srv.category_id),
        imageUrl: srv.image_url || resolveServiceImageUrl(`${srv.category_id} ${srv.service_name}`),
        priorityWeight: 18,
        navigation: {
          type: 'service_category',
          categoryId: srv.category_id,
          title: catName,
          subcategoryId: srv.subcategory_id,
        },
      });
    });

  // Express 15m curated quick SKUs (when distinct)
  EXPRESS_CATALOG.forEach((exp) => {
    records.push({
      id: `exp_${exp.id}`,
      scope: 'Services',
      groupLabel: 'Services',
      title: exp.title,
      subtitle: `${exp.etaMinutes}m Express • ★ ${exp.rating} • ${exp.description}`,
      keywords: [exp.title, exp.category, exp.description, 'express', '15m'],
      badgeText: '15m Express',
      badgeTone: 'emerald',
      actionLabel: 'Book',
      priceText: `₹${exp.price}`,
      iconKey: mapServiceCategoryIconKey(exp.category),
      imageUrl: exp.imageUrl || resolveServiceImageUrl(`${exp.category} ${exp.title}`),
      priorityWeight: 22,
      navigation: {
        type: 'service_category',
        categoryId: `cat_${exp.category === 'appliance' ? 'appliance' : exp.category}`,
        title: exp.category.charAt(0).toUpperCase() + exp.category.slice(1),
      },
    });
  });

  serviceBookings.forEach((bk) => {
    records.push({
      id: `srpbk_${bk.id}`,
      scope: 'Services',
      groupLabel: 'Services',
      title: `${bk.title} (${bk.status})`,
      subtitle: `Booking #${bk.id} • ${bk.dateStr} • ${bk.slotStr}`,
      keywords: ['booking', 'scheduled', bk.id, bk.title, bk.dateStr],
      badgeText: bk.status,
      badgeTone: bk.status === 'Scheduled' ? 'amber' : 'emerald',
      actionLabel: 'Track',
      priceText: `₹${bk.amount.toLocaleString('en-IN')}`,
      iconKey: 'services',
      imageUrl: bk.imageUrl || resolveServiceImageUrl(bk.title),
      priorityWeight: 24,
      navigation: { type: 'screen', screenId: 'SCR_TICK_04', toast: `Opening Bookings (#${bk.id})` },
    });
  });

  // 2. MODULE 06A: Live Helpdesk Tickets
  tickets.forEach((tkt) => {
    const isResolved = tkt.status === 'resolved' || tkt.status === 'auto_closed';
    records.push({
      id: `tkt_${tkt.id}`,
      scope: 'Tickets',
      groupLabel: 'Helpdesk',
      title: tkt.title,
      subtitle: `#${tkt.id} • ${tkt.unitOrArea} • ${tkt.technician?.name || tkt.categoryLabel}`,
      keywords: [
        tkt.id,
        tkt.title,
        tkt.description,
        tkt.categoryLabel,
        tkt.unitOrArea,
        tkt.technician?.name || '',
        'ticket',
        'complaint',
        'helpdesk',
      ],
      badgeText: `#${tkt.id}`,
      badgeTone: isResolved ? 'emerald' : tkt.priority === 'emergency' ? 'crimson' : 'amber',
      actionLabel: 'Track',
      iconKey: 'ticket',
      priorityWeight: isResolved ? 16 : 30,
      navigation: { type: 'ticket', ticketId: tkt.id },
    });
  });

  // 3. MODULE 03 & 04: Gate Visitors, Delivery PINs, Daily Help & Staff Directory
  visitors.forEach((vis) => {
    records.push({
      id: `vis_${vis.id}`,
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: vis.name,
      subtitle: `${vis.companyName ? `${vis.companyName} • ` : ''}${vis.gateNumber} • PIN ${vis.entryCode} • ${vis.expectedTime}`,
      keywords: [
        vis.name,
        vis.category,
        vis.entryCode,
        vis.gateNumber,
        vis.vehicleNo || '',
        vis.companyName || '',
        'visitor',
        'gate pass',
        'pin',
      ],
      badgeText: vis.category === 'delivery' ? 'Delivery' : vis.category === 'cab' ? 'Cab' : 'Guest',
      badgeTone: vis.status === 'in_campus' ? 'emerald' : 'amber',
      actionLabel: 'View PIN',
      iconKey:
        vis.category === 'delivery'
          ? 'delivery'
          : vis.category === 'cab'
          ? 'cab'
          : 'visitor',
      priorityWeight: vis.status !== 'departed' ? 28 : 14,
      navigation: { type: 'visitor', visitorId: vis.id },
    });
  });

  records.push(
    {
      id: 'act_preapprove_guest',
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: 'Pre-Approve Guest Pass',
      subtitle: 'Generate instant 6-digit gate PIN for visitors',
      keywords: ['invite', 'guest', 'otp', 'pin', 'pre approve', 'gate'],
      badgeText: 'Quick Pass',
      badgeTone: 'emerald',
      actionLabel: 'Invite',
      iconKey: 'visitor',
      priorityWeight: 20,
      navigation: { type: 'screen', screenId: 'SCR_GATE_02' },
    },
    {
      id: 'act_delivery_pass',
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: 'Delivery Drop Pass (Swiggy / Amazon)',
      subtitle: 'Leave at Gate security drop-box or allow doorstep entry',
      keywords: ['swiggy', 'zomato', 'amazon', 'flipkart', 'delivery', 'parcel', 'courier'],
      badgeText: 'Gate Action',
      badgeTone: 'emerald',
      actionLabel: 'Approve',
      iconKey: 'delivery',
      priorityWeight: 20,
      navigation: { type: 'screen', screenId: 'SCR_GATE_04' },
    }
  );

  staffMembers.forEach((stf) => {
    records.push({
      id: `stf_${stf.id}`,
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: `${stf.name} (${stf.role})`,
      subtitle: `${stf.status === 'in_campus' ? 'Inside Campus' : 'Outside Campus'} • ${stf.gateNumber || 'Registered Staff'} • ₹${stf.salaryPerMonth.toLocaleString('en-IN')}/mo`,
      keywords: [stf.name, stf.role, stf.phone, 'daily help', 'staff', 'maid', 'cook', 'driver'],
      badgeText: stf.status === 'in_campus' ? 'Inside' : 'Staff',
      badgeTone: stf.status === 'in_campus' ? 'emerald' : 'neutral',
      actionLabel: 'Profile',
      iconKey: mapStaffIconKey(stf.role),
      priorityWeight: stf.status === 'in_campus' ? 26 : 18,
      navigation: { type: 'staff', staffId: stf.id, staffCategory: 'domestic' },
    });
  });

  DIRECTORY_STAFF_CARDS.forEach((dir) => {
    records.push({
      id: `dirstf_${dir.id}`,
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: `${dir.name} (${dir.role} • Open to Work)`,
      subtitle: `Community Directory • ★ ${dir.rating} (${dir.reviewsCount}) • ${dir.experienceStr || 'Verified'}`,
      keywords: [dir.name, dir.role, 'hire', 'directory', 'cook', 'maid', 'community staff'],
      badgeText: 'Directory',
      badgeTone: 'emerald',
      actionLabel: 'View',
      iconKey: mapStaffIconKey(dir.role),
      priorityWeight: 15,
      navigation: { type: 'staff', staffId: dir.id, staffCategory: 'directory' },
    });
  });

  DIRECTORY_CATEGORIES.slice(0, 6).forEach((dcat) => {
    records.push({
      id: `dircat_${dcat.id}`,
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: `Find Verified ${dcat.name}`,
      subtitle: `${dcat.count} community-verified professionals in society`,
      keywords: [dcat.name, 'hire', 'maid', 'cook', 'car cleaner', 'staff directory'],
      badgeText: `${dcat.count} Listed`,
      badgeTone: 'neutral',
      actionLabel: 'Browse',
      iconKey: mapStaffIconKey(dcat.name),
      priorityWeight: 12,
      navigation: { type: 'screen', screenId: 'SCR_STAFF_03' },
    });
  });

  // 4. MODULE 05: Bills, Itemized Invoices, Smart Meter & Account Ledger
  records.push(
    {
      id: 'bill_nov_maint',
      scope: 'Bills',
      groupLabel: 'Bills & Meters',
      title: 'Monthly Maintenance Bill (November 2026)',
      subtitle: `${activeFlat.unit} • Due on 05 Dec • UPI / Card Ready`,
      keywords: ['maintenance', 'bill', 'dues', 'november', '4250', 'pay', 'invoice', 'society fee'],
      badgeText: 'Due Soon',
      badgeTone: 'amber',
      actionLabel: 'Pay Now',
      priceText: '₹4,250',
      iconKey: 'bill',
      priorityWeight: 32,
      navigation: { type: 'payment', amount: 4250, screenId: 'SCR_PAY_01' },
    },
    {
      id: 'bill_eb_meter',
      scope: 'Bills',
      groupLabel: 'Bills & Meters',
      title: 'Smart Prepaid EB Meter #MTR-1204',
      subtitle: 'Live Balance ₹840.50 • BESCOM Tariffs & 7-Day Usage Graph',
      keywords: ['eb', 'meter', 'electricity', 'bijli', 'power', 'recharge', 'prepaid', '840', 'bescom'],
      badgeText: 'Smart Meter',
      badgeTone: 'emerald',
      actionLabel: 'Recharge',
      priceText: '₹840.50',
      iconKey: 'meter',
      priorityWeight: 29,
      navigation: { type: 'screen', screenId: 'SCR_PAY_04' },
    },
    {
      id: 'bill_itemized_inv',
      scope: 'Bills',
      groupLabel: 'Bills & Meters',
      title: 'Itemized Maintenance Breakdown & GST',
      subtitle: 'Sinking Fund, Water Charges, DG Backup & Clubhouse Levy',
      keywords: ['itemized', 'breakdown', 'tax', 'gst', 'water charge', 'sinking fund', 'invoice'],
      badgeText: 'Invoice',
      badgeTone: 'neutral',
      actionLabel: 'View',
      iconKey: 'receipt',
      priorityWeight: 20,
      navigation: { type: 'screen', screenId: 'SCR_PAY_02' },
    },
    {
      id: 'bill_ledger_hist',
      scope: 'Bills',
      groupLabel: 'Bills & Meters',
      title: 'Account Ledger & Past Payment Receipts',
      subtitle: 'Download PDF receipts (Latest #TXN-9402910 • ₹4,250)',
      keywords: ['ledger', 'receipt', 'history', 'txn', 'download pdf', 'statement'],
      badgeText: 'Receipts',
      badgeTone: 'emerald',
      actionLabel: 'Ledger',
      iconKey: 'card',
      priorityWeight: 19,
      navigation: { type: 'screen', screenId: 'SCR_PAY_06' },
    }
  );

  // 5. MODULE 08: Society Notices, Amenities, Classes, Intercom, Passes & Forum
  SAMPLE_NOTICES.forEach((ntc) => {
    records.push({
      id: `ntc_${ntc.id}`,
      scope: 'Society',
      groupLabel: 'Society',
      title: ntc.title,
      subtitle: `${ntc.department} • ${ntc.dateStr} • ${ntc.summary}`,
      keywords: [ntc.title, ntc.department, ntc.summary, ntc.category || '', 'notice', 'circular'],
      badgeText: ntc.priority === 'urgent' ? 'Urgent Notice' : 'Notice',
      badgeTone: ntc.priority === 'urgent' ? 'crimson' : 'amber',
      actionLabel: 'Read',
      iconKey: 'notice',
      priorityWeight: ntc.priority === 'urgent' ? 27 : 18,
      navigation: { type: 'screen', screenId: 'SCR_SOC_03', toast: `Opening Notice: ${ntc.title}` },
    });
  });

  INITIAL_AMENITIES.forEach((amn) => {
    records.push({
      id: `amn_${amn.id}`,
      scope: 'Society',
      groupLabel: 'Society',
      title: amn.name,
      subtitle: `${amn.category} • ${amn.timing} • ${amn.charge}`,
      keywords: [amn.name, amn.category, amn.charge, 'clubhouse', 'amenities', 'book slot'],
      badgeText: amn.category,
      badgeTone: 'emerald',
      actionLabel: 'Book Slot',
      iconKey: amn.category === 'Clubhouse' ? 'clubhouse' : 'amenity',
      priorityWeight: 17,
      navigation: { type: 'screen', screenId: 'SCR_SOC_02', toast: `Opening ${amn.name}` },
    });
  });

  INITIAL_CLASSES.forEach((cls) => {
    records.push({
      id: `cls_${cls.id}`,
      scope: 'Society',
      groupLabel: 'Society',
      title: cls.title,
      subtitle: `${cls.instructor} • ${cls.schedule} • ${cls.fee}`,
      keywords: [cls.title, cls.category, cls.instructor, 'class', 'coaching', 'fitness'],
      badgeText: cls.status,
      badgeTone: 'neutral',
      actionLabel: 'Enroll',
      iconKey: 'amenity',
      priorityWeight: 14,
      navigation: { type: 'screen', screenId: 'SCR_SOC_02' },
    });
  });

  INTERCOM_CONTACTS.forEach((ic) => {
    records.push({
      id: `ic_${ic.id}`,
      scope: ic.priority === 'high' ? 'Emergency' : 'Society',
      groupLabel: ic.priority === 'high' ? 'Emergency' : 'Society',
      title: ic.title,
      subtitle: `${ic.extension} • ${ic.subtext}`,
      keywords: [ic.title, ic.category, ic.extension, ic.subtext, 'intercom', 'call', 'guard'],
      badgeText: ic.extension,
      badgeTone: ic.priority === 'high' ? 'crimson' : 'neutral',
      actionLabel: 'Dial',
      iconKey: ic.priority === 'high' ? 'guard' : 'intercom',
      priorityWeight: ic.priority === 'high' ? 25 : 15,
      navigation: {
        type: 'screen',
        screenId: 'SCR_SOC_05',
        toast: `Dialing ${ic.title} (${ic.extension})`,
      },
    });
  });

  visitPasses.forEach((vp) => {
    records.push({
      id: `vp_${vp.id}`,
      scope: 'Gate & Staff',
      groupLabel: 'Gate & Staff',
      title: `Visit Pass: ${vp.personName}`,
      subtitle: `${vp.purpose} • ${vp.dateStr} • PIN ${vp.pinCode}`,
      keywords: [vp.personName, vp.purpose, vp.pinCode, vp.unitLabel, 'visit pass', 'pin'],
      badgeText: vp.status === 'approved' ? 'Approved' : 'Pending',
      badgeTone: vp.status === 'approved' ? 'emerald' : 'amber',
      actionLabel: 'Pass',
      iconKey: 'pinless',
      priorityWeight: 16,
      navigation: { type: 'screen', screenId: 'SCR_SOC_07' },
    });
  });

  records.push(
    {
      id: 'soc_forum',
      scope: 'Society',
      groupLabel: 'Society',
      title: 'Resident Forum & Community Polls',
      subtitle: 'Discuss society rules, events & EV charging initiatives',
      keywords: ['forum', 'community', 'discussion', 'poll', 'chat'],
      badgeText: 'Forum',
      badgeTone: 'neutral',
      actionLabel: 'Open',
      iconKey: 'forum',
      priorityWeight: 14,
      navigation: { type: 'screen', screenId: 'SCR_SOC_04' },
    },
    {
      id: 'soc_pinless',
      scope: 'Society',
      groupLabel: 'Society',
      title: 'Pinless Automated Gate Calling',
      subtitle: 'Auto-verify known contacts at Main Gate kiosk',
      keywords: ['pinless', 'gate call', 'auto approve'],
      badgeText: 'Feature',
      badgeTone: 'emerald',
      actionLabel: 'Setup',
      iconKey: 'pinless',
      priorityWeight: 13,
      navigation: { type: 'screen', screenId: 'SCR_SOC_06' },
    }
  );

  // 6. MODULE 09: Live Neighbor Marketplace Items
  marketplaceItems.forEach((item) => {
    records.push({
      id: `mkt_${item.id}`,
      scope: 'Marketplace',
      groupLabel: 'Marketplace',
      title: item.title,
      subtitle: `${item.category} • ${item.condition} • ${item.sellerUnit}`,
      keywords: [
        item.title,
        item.category,
        item.brand || '',
        item.condition,
        item.sellerName,
        item.sellerUnit,
        'buy',
        'sell',
        'marketplace',
      ],
      badgeText: item.condition,
      badgeTone: 'emerald',
      actionLabel: 'Chat',
      priceText: `₹${item.price.toLocaleString('en-IN')}`,
      iconKey: 'marketplace',
      imageUrl: item.imageUrl || item.images?.[0],
      priorityWeight: 19,
      navigation: { type: 'marketplace_item', itemId: item.id },
    });
  });

  records.push({
    id: 'mkt_sell_cta',
    scope: 'Marketplace',
    groupLabel: 'Marketplace',
    title: 'Post / Sell Item to Neighbors',
    subtitle: 'Zero-commission classifieds within your gated society',
    keywords: ['sell', 'create listing', 'post', 'furniture', 'electronics'],
    badgeText: 'Sell Free',
    badgeTone: 'emerald',
    actionLabel: 'Sell',
    iconKey: 'marketplace',
    priorityWeight: 14,
    navigation: { type: 'screen', screenId: 'SCR_MKT_02' },
  });

  // 7. MODULE 02, 07 & 11: Household, Smart Door Lock, Vehicles, Flats & Activity Log
  INITIAL_HOUSEHOLD_MEMBERS.forEach((mem) => {
    records.push({
      id: `mem_${mem.id}`,
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: `${mem.name} (${mem.relation})`,
      subtitle: `${mem.role} • ${mem.canApproveGuests ? 'Gate approval enabled' : 'Dependent'}`,
      keywords: [mem.name, mem.relation, mem.role, mem.phone, 'family', 'member', 'tenant'],
      badgeText: mem.role,
      badgeTone: mem.role === 'Admin' ? 'emerald' : 'neutral',
      actionLabel: 'Manage',
      iconKey: 'family',
      priorityWeight: 15,
      navigation: { type: 'screen', screenId: 'SCR_SETT_02' },
    });
  });

  INITIAL_VEHICLES.forEach((veh) => {
    records.push({
      id: `veh_${veh.id}`,
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: `${veh.model} (${veh.plateNumber})`,
      subtitle: `${veh.parkingSlot} • ${veh.rfidTag}`,
      keywords: [veh.plateNumber, veh.model, veh.type, veh.parkingSlot, veh.rfidTag, 'car', 'bike', 'rfid', 'vehicle'],
      badgeText: veh.barrierSync ? 'RFID Synced' : veh.type,
      badgeTone: 'emerald',
      actionLabel: 'RFID',
      iconKey: 'vehicle',
      priorityWeight: 19,
      navigation: { type: 'screen', screenId: 'SCR_SETT_03' },
    });
  });

  records.push(
    {
      id: 'hh_smart_lock',
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: 'Main Door Smart Lock & Guest PIN',
      subtitle: 'Deadbolt status • Temporary PIN #8492 & BLE unlock',
      keywords: ['smart lock', 'door lock', 'pin', '8492', 'deadbolt', 'unlock'],
      badgeText: 'Protected',
      badgeTone: 'emerald',
      actionLabel: 'Control',
      iconKey: 'lock',
      priorityWeight: 23,
      navigation: { type: 'screen', screenId: 'SCR_SETT_05' },
    },
    {
      id: 'hh_wrong_parking',
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: 'Report Wrong Parking / Vehicle Alert',
      subtitle: 'Notify vehicle owner instantly without revealing phone number',
      keywords: ['parking', 'wrong parking', 'vehicle blocked', 'car'],
      badgeText: 'Security',
      badgeTone: 'amber',
      actionLabel: 'Report',
      iconKey: 'vehicle',
      priorityWeight: 15,
      navigation: { type: 'screen', screenId: 'SCR_SETT_04' },
    },
    {
      id: 'hh_flat_switch',
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: `Switch Residence Unit (${activeFlat.unit})`,
      subtitle: `${USER_FLATS.length} linked units • Owner & Tenant profiles`,
      keywords: ['switch flat', 'unit', 'apartment', 'tower 2', 'villa 42', activeFlat.unit],
      badgeText: 'Switch Flat',
      badgeTone: 'neutral',
      actionLabel: 'Switch',
      iconKey: 'flat',
      priorityWeight: 16,
      navigation: { type: 'flat_switcher' },
    },
    {
      id: 'hh_activity_log',
      scope: 'Household',
      groupLabel: 'Home & Locks',
      title: `Perimeter Activity Timeline (${SAMPLE_ACTIVITIES.length} Events)`,
      subtitle: 'Gate entries, RFID logs, payments & helpdesk audit trail',
      keywords: ['activity', 'timeline', 'history', 'audit', 'logs'],
      badgeText: 'Audit Log',
      badgeTone: 'neutral',
      actionLabel: 'View Log',
      iconKey: 'activity',
      priorityWeight: 13,
      navigation: { type: 'screen', screenId: 'SCR_HOME_04' },
    }
  );

  // 8. MODULE 10: Emergency SOS & Neighborhood Helplines
  HELPLINES.forEach((hl) => {
    records.push({
      id: `hl_${hl.id}`,
      scope: 'Emergency',
      groupLabel: 'Emergency',
      title: hl.name,
      subtitle: `${hl.phone} • ${hl.distance} • ${hl.timing}`,
      keywords: [hl.name, hl.category, hl.phone, hl.address, 'emergency', 'hospital', 'police', 'fire'],
      badgeText: hl.is24x7 ? '24x7' : hl.category,
      badgeTone: 'crimson',
      actionLabel: 'Helpline',
      iconKey: 'helpline',
      priorityWeight: hl.priority === 'high' ? 24 : 16,
      navigation: { type: 'screen', screenId: 'SCR_SOS_02' },
    });
  });

  records.push(
    {
      id: 'sos_medical',
      scope: 'Emergency',
      groupLabel: 'Emergency',
      title: 'Trigger Emergency SOS (Medical / Fire / Security)',
      subtitle: 'Alert Gate 1 security guards & emergency contacts in 3 seconds',
      keywords: ['sos', 'emergency', 'panic', 'ambulance', 'guard dispatch'],
      badgeText: 'Critical SOS',
      badgeTone: 'crimson',
      actionLabel: 'Open SOS',
      iconKey: 'emergency',
      priorityWeight: 26,
      navigation: { type: 'screen', screenId: 'SCR_SOS_01' },
    },
    {
      id: 'sos_guard_dial',
      scope: 'Emergency',
      groupLabel: 'Emergency',
      title: 'Call Main Gate Guard Intercom',
      subtitle: 'Instant VoIP security desk connection',
      keywords: ['call guard', 'security call', 'intercom', 'gate 1'],
      badgeText: 'Live Desk',
      badgeTone: 'crimson',
      actionLabel: 'Call',
      iconKey: 'guard',
      priorityWeight: 22,
      navigation: { type: 'screen', screenId: 'SCR_SOS_03' },
    }
  );

  return records;
}
