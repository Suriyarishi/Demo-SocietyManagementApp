import React, { useState } from 'react';
import { MobileDeviceFrame } from './components/MobileDeviceFrame';
import { AppBottomNav, RootTabType } from './components/AppBottomNav';

// Module 01: Auth & Onboarding
import { WelcomeMobileScreen } from './screens/module01-auth/WelcomeMobileScreen';
import { OtpVerificationScreen } from './screens/module01-auth/OtpVerificationScreen';
import { SocietySearchScreen, SocietyItem } from './screens/module01-auth/SocietySearchScreen';
import { FlatSelectionScreen } from './screens/module01-auth/FlatSelectionScreen';
import { DocumentUploadScreen, ResidentRole } from './screens/module01-auth/DocumentUploadScreen';
import { ProvisionalAccessScreen } from './screens/module01-auth/ProvisionalAccessScreen';

// Module 02: Home Hub
import { HomeScreen } from './screens/module02-home/HomeScreen';
import { GlobalSearchScreen } from './screens/module02-home/GlobalSearchScreen';
import type { SearchNavigationAction, SearchScope } from './screens/module02-home/search/searchTypes';
import { MultiFlatSelectorSheet, FlatEntity, USER_FLATS } from './screens/module02-home/MultiFlatSelectorSheet';
import { ActivityTimelineScreen } from './screens/module02-home/ActivityTimelineScreen';

// Module 07: Profile & Resident Settings
import { ProfileSettingsScreen } from './screens/module07-settings/ProfileSettingsScreen';
import { HouseholdMembersScreen } from './screens/module07-settings/HouseholdMembersScreen';
import { SecurityPreferencesScreen } from './screens/module07-settings/SecurityPreferencesScreen';

// Module 08: Society Living Hub & Community
import { SocietyHubScreen } from './screens/module08-society/SocietyHubScreen';
import { AmenityBookingScreen } from './screens/module08-society/AmenityBookingScreen';
import { NoticesCircularsScreen } from './screens/module08-society/NoticesCircularsScreen';
import { SocietyForumScreen } from './screens/module08-society/SocietyForumScreen';
import { IntercomDirectoryScreen } from './screens/module08-society/IntercomDirectoryScreen';
import { PinlessEntryScreen } from './screens/module08-society/PinlessEntryScreen';
import { VisitPassScreen, VisitPassRecord } from './screens/module08-society/VisitPassScreen';

// Module 09: Resident Marketplace & Pre-Loved Classifieds
import { MarketplaceHubScreen, MarketplaceItem, SAMPLE_MARKETPLACE_ITEMS } from './screens/module09-marketplace/MarketplaceHubScreen';
import { CreateListingScreen } from './screens/module09-marketplace/CreateListingScreen';
import { ListingDetailChatScreen } from './screens/module09-marketplace/ListingDetailChatScreen';

// Module 10: Critical Safety, Emergency SOS & Guard Intercom
import { EmergencyHubScreen, EmergencyType } from './screens/module10-emergency/EmergencyHubScreen';
import { ActiveSosCountdownScreen } from './screens/module10-emergency/ActiveSosCountdownScreen';
import { GuardDispatchLiveScreen } from './screens/module10-emergency/GuardDispatchLiveScreen';
import { GuardIntercomDialerScreen } from './screens/module10-emergency/GuardIntercomDialerScreen';
import { EmergencyHelplinesScreen } from './screens/module10-emergency/EmergencyHelplinesScreen';

// Module 11: Household Management, Vehicles, Family & Settings
import { HouseholdSettingsHubScreen } from './screens/module11-household/HouseholdSettingsHubScreen';
import { FamilyTenantGovernanceScreen } from './screens/module11-household/FamilyTenantGovernanceScreen';
import { VehicleRegistryScreen } from './screens/module11-household/VehicleRegistryScreen';
import { WrongParkingReportScreen } from './screens/module11-household/WrongParkingReportScreen';
import { SmartDoorLockScreen } from './screens/module11-household/SmartDoorLockScreen';
import { NotificationSoundScreen } from './screens/module11-household/NotificationSoundScreen';

// Module 03: Gate Pass & Visitors
import { GateOverviewScreen, VisitorRecord, SAMPLE_VISITORS } from './screens/module03-gate/GateOverviewScreen';
import { PreApproveGuestScreen, PreApproveGuestFormData } from './screens/module03-gate/PreApproveGuestScreen';
import { GuestPassShareScreen } from './screens/module03-gate/GuestPassShareScreen';
import { DeliveryPassScreen, DeliveryPassData } from './screens/module03-gate/DeliveryPassScreen';
import { CabOverstayScreen } from './screens/module03-gate/CabOverstayScreen';
import { IncomingGateKnockScreen } from './screens/module03-gate/IncomingGateKnockScreen';
import { VisitorDetailScreen } from './screens/module03-gate/VisitorDetailScreen';

// Module 04: Daily Staff
import { StaffDashboardScreen, DomesticStaffMember, SAMPLE_HOUSEHOLD_STAFF } from './screens/module04-staff/StaffDashboardScreen';
import { StaffProfileAttendanceScreen } from './screens/module04-staff/StaffProfileAttendanceScreen';
import { CommunityStaffDirectoryScreen, DIRECTORY_STAFF_CARDS } from './screens/module04-staff/CommunityStaffDirectoryScreen';
import { AddStaffScreen } from './screens/module04-staff/AddStaffScreen';
import { StaffSalaryLedgerScreen } from './screens/module04-staff/StaffSalaryLedgerScreen';
import { StaffPaymentScreen, StaffTransaction } from './screens/module04-staff/StaffPaymentScreen';
import { StaffAttendanceScreen } from './screens/module04-staff/StaffAttendanceScreen';
import { StaffTransactionsScreen } from './screens/module04-staff/StaffTransactionsScreen';

// Module 05: Financials & Society Dues
import { FinancialHubScreen } from './screens/module05-payments/FinancialHubScreen';
import { ItemizedBillScreen } from './screens/module05-payments/ItemizedBillScreen';
import { CheckoutGatewayScreen } from './screens/module05-payments/CheckoutGatewayScreen';
import { PaymentReceiptScreen } from './screens/module05-payments/PaymentReceiptScreen';
import { SmartMeterScreen } from './screens/module05-payments/SmartMeterScreen';
import { AccountLedgerScreen } from './screens/module05-payments/AccountLedgerScreen';

// Module 06: Tickets & SLA Helpdesk
import { HelpdeskHubScreen, MaintenanceTicket, SAMPLE_TICKETS } from './screens/module06-tickets/HelpdeskHubScreen';
import { CreateTicketScreen, TicketFormData } from './screens/module06-tickets/CreateTicketScreen';
import { TicketDetailSlaScreen } from './screens/module06-tickets/TicketDetailSlaScreen';
import { ExpressServicesScreen, ExpressServiceItem, EXPRESS_CATALOG, ExpressCatalogTarget } from './screens/module06-tickets/ExpressServicesScreen';
import { BookServiceScreen } from './screens/module06-tickets/BookServiceScreen';
import { TicketSignoffScreen } from './screens/module06-tickets/TicketSignoffScreen';
import {
  INITIAL_CART_ITEMS,
  INITIAL_BOOKINGS,
  createServiceBookingRecord,
  filterOutCheckedOutCartItems,
  type CartServiceItem,
  type ServiceBookingRecord,
} from './screens/module06-tickets/home-services/homeServicesData';
import { HomeServicesProvider } from './screens/module06-tickets/home-services/HomeServicesContext';
import {
  createTicketFromForm,
  appendTicketCommentRecord,
  updateTicketStatusRecord,
} from './screens/module06-tickets/ticketData';

import { ShieldAlert, CheckCircle, X } from 'lucide-react';

export function App() {
  // Navigation History Stack (Back-stack based routing)
  const [navStack, setNavStack] = useState<string[]>(['SCR_HOME_01']);
  const currentScreenId = navStack[navStack.length - 1] || 'SCR_HOME_01';

  // Shared Global App State
  const [activeFlat, setActiveFlat] = useState<FlatEntity>(USER_FLATS[0]);
  const [showFlatSheet, setShowFlatSheet] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Emergency SOS State
  const [showSosModal, setShowSosModal] = useState<boolean>(false);
  const [sosCountdown, setSosCountdown] = useState<number>(3);
  const [sosTriggered, setSosTriggered] = useState<boolean>(false);

  // Selected Entities for Detail Views
  const [selectedVisitor, setSelectedVisitor] = useState<VisitorRecord>(SAMPLE_VISITORS[0]);
  const [activeGuestPass, setActiveGuestPass] = useState<PreApproveGuestFormData>({
    guestName: 'Rahul Sharma & Family',
    phone: '9845012345',
    guestType: 'individual',
    dateStr: 'Today',
    timeSlot: 'Afternoon (12 PM – 5 PM)',
    hasVehicle: true,
    vehicleNo: 'KA-05-MQ-3819',
  });
  const [selectedStaff, setSelectedStaff] = useState<DomesticStaffMember>(SAMPLE_HOUSEHOLD_STAFF[0]);
  const [staffTransactions, setStaffTransactions] = useState<StaffTransaction[]>([]);
  const [payAmount, setPayAmount] = useState<number>(4250);
  const [receiptData, setReceiptData] = useState<any>({
    amount: 4250,
    txnId: 'TXN-9402910',
    timestamp: '09:42 AM',
    date: '26 Nov 2026',
    method: 'BHARAT UPI (PhonePe)',
    flat: 'Tower 2 - Flat 1204',
    society: 'Prestige Lakeside Habitat Association',
  });
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(SAMPLE_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string>(SAMPLE_TICKETS[0].id);
  const selectedTicket = tickets.find((t) => t.id === selectedTicketId) ?? tickets[0];
  const [selectedService, setSelectedService] = useState<ExpressServiceItem>(EXPRESS_CATALOG[0]);
  const [serviceCart, setServiceCart] = useState<CartServiceItem[]>(INITIAL_CART_ITEMS);
  const [serviceBookings, setServiceBookings] = useState<ServiceBookingRecord[]>(INITIAL_BOOKINGS);
  const [checkoutCartItems, setCheckoutCartItems] = useState<CartServiceItem[]>([]);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState<string>('');
  const [searchInitialScope, setSearchInitialScope] = useState<SearchScope>('All');
  const [searchTicketDraft, setSearchTicketDraft] = useState<string>('');
  const [serviceCatalogTarget, setServiceCatalogTarget] = useState<ExpressCatalogTarget | null>(null);
  const [selectedMarketplaceItem, setSelectedMarketplaceItem] = useState<MarketplaceItem>(SAMPLE_MARKETPLACE_ITEMS[0]);
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(SAMPLE_MARKETPLACE_ITEMS);
  const [visitPassGiven, setVisitPassGiven] = useState<VisitPassRecord[]>([]);
  const [activeSosType, setActiveSosType] = useState<EmergencyType>('medical');
  const [isSosSilent, setIsSosSilent] = useState<boolean>(false);

  // Module 01 Onboarding Form State
  const [onboardingPhone, setOnboardingPhone] = useState<string>('9876543210');
  const [onboardingSociety, setOnboardingSociety] = useState<SocietyItem>({
    id: 'soc_01',
    name: 'Prestige Lakeside Habitat',
    locality: 'Whitefield',
    city: 'Bengaluru',
    flatsCount: '3,428 Flats',
    gateStatus: 'verified',
    address: 'Varthur Main Road, Gunjur, Bengaluru, Karnataka 560087',
  });
  const [onboardingUnit, setOnboardingUnit] = useState<{ tower: string; flatNumber: string; floor: string }>({
    tower: 'Tower 2',
    flatNumber: '1204',
    floor: '12',
  });
  const [onboardingRole, setOnboardingRole] = useState<ResidentRole>('tenant');
  const [onboardingDocSubmitted, setOnboardingDocSubmitted] = useState<boolean>(true);

  // Router Functions
  const pushScreen = (screenId: string) => {
    setNavStack((prev) => [...prev, screenId]);
  };

  const goBack = () => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['SCR_HOME_01']));
  };

  const resetTo = (screenId: string) => {
    setNavStack([screenId]);
  };

  const switchTab = (tab: RootTabType) => {
    switch (tab) {
      case 'home':
        resetTo('SCR_HOME_01');
        break;
      case 'search':
        setSearchInitialScope('All');
        resetTo('SCR_HOME_02');
        break;
      case 'society':
        resetTo('SCR_SOC_01');
        break;
      case 'services':
        resetTo('SCR_TICK_01');
        break;
      case 'activity':
      case 'bills':
        resetTo('SCR_HOME_04');
        break;
      case 'profile':
        resetTo('SCR_SETT_01');
        break;
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // SOS Countdown Trigger
  const handleTriggerSOS = () => {
    setShowSosModal(true);
    setSosTriggered(false);
    setSosCountdown(3);

    const interval = setInterval(() => {
      setSosCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSosTriggered(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const getActiveTab = (): RootTabType => {
    if (currentScreenId === 'SCR_HOME_02') return 'search';
    if (currentScreenId.startsWith('SCR_TICK_')) return 'services';
    if (currentScreenId === 'SCR_HOME_04' || currentScreenId.startsWith('SCR_PAY_')) return 'services';
    if (currentScreenId.startsWith('SCR_SETT_') || currentScreenId.startsWith('SCR_SET_')) return 'profile';
    if (currentScreenId.startsWith('SCR_SOC_') || currentScreenId.startsWith('SCR_MKT_')) return 'society';
    if (currentScreenId.startsWith('SCR_STAFF_')) return 'profile';
    return 'home';
  };

  // Only show bottom navigation dock on 5 primary root hub tabs (hidesBottomBarWhenPushed = true on all detail/flow/checkout screens)
  const ROOT_SCREEN_IDS = [
    'SCR_HOME_01', // Home Command Hub
    'SCR_HOME_02', // Global Search & Directory
    'SCR_SOC_01',  // Society Hub
    'SCR_TICK_01', // Services (Helpdesk & Express Services Hub)
    'SCR_SETT_01', // Household & Settings Hub
    'SCR_SETTING_01',
    'SCR_SET_01',
  ];
  const shouldShowBottomNav = ROOT_SCREEN_IDS.includes(currentScreenId);

  return (
    <HomeServicesProvider activeFlat={activeFlat}>
      <MobileDeviceFrame>
      {/* Toast Notification (Anchored inside phone viewport) */}
      {toastMessage && (
        <div className="absolute top-14 left-3 right-3 z-50 p-3 rounded-2xl bg-slate-900/95 text-white border border-slate-700 text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top duration-200">
          <CheckCircle size={15} className="text-emerald-400 shrink-0" />
          <span className="flex-1 text-[11px] leading-tight">{toastMessage}</span>
        </div>
      )}

      {/* Main Viewport Routing Canvas (Independently Scrollable Stream) */}
      <div className="w-full flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative flex flex-col justify-between">
        {/* ========================================================
            MODULE 02: HOME COMMAND HUB
            ======================================================== */}
        {currentScreenId === 'SCR_HOME_01' && (
          <HomeScreen
            activeFlat={activeFlat}
            onOpenFlatSwitcher={() => setShowFlatSheet(true)}
            onOpenSearch={() => {
              setSearchInitialScope('All');
              pushScreen('SCR_HOME_02');
            }}
            onOpenProfileSettings={() => pushScreen('SCR_SETT_01')}
            onOpenActivityHistory={() => pushScreen('SCR_HOME_04')}
            onNavigateTab={(tab) => {
              if (tab === 'home') resetTo('SCR_HOME_01');
              else if (tab === 'community') resetTo('SCR_SOC_01');
              else if (tab === 'gate') pushScreen('SCR_GATE_01');
              else if (tab === 'services') resetTo('SCR_TICK_01');
            }}
            onTriggerSOS={() => pushScreen('SCR_SOS_01')}
            onPreApproveGuest={() => pushScreen('SCR_GATE_02')}
            onDeliveryPass={() => pushScreen('SCR_GATE_04')}
            onPayBills={() => pushScreen('SCR_PAY_01')}
            onDailyHelp={() => pushScreen('SCR_STAFF_01')}
            onOpenAmenities={() => pushScreen('SCR_SOC_02')}
            onOpenNotices={() => pushScreen('SCR_SOC_03')}
            onOpenForum={() => pushScreen('SCR_SOC_04')}
            onOpenDirectory={() => pushScreen('SCR_SOC_05')}
            onOpenPinless={() => pushScreen('SCR_SOC_06')}
            onOpenVisitPass={() => pushScreen('SCR_SOC_07')}
            onOpenMarketplace={() => pushScreen('SCR_MKT_01')}
            onOpenSmartMeter={() => pushScreen('SCR_PAY_04')}
            onOpenItemizedBill={() => pushScreen('SCR_PAY_02')}
            onOpenHomeServices={() => {
              setServiceCatalogTarget(null);
              pushScreen('SCR_TICK_04');
            }}
            onSelectExpressService={(srv) => {
              const matched = EXPRESS_CATALOG.find(
                (item) =>
                  item.title.toLowerCase().includes(srv.title.toLowerCase()) ||
                  srv.title.toLowerCase().includes(item.title.toLowerCase())
              );
              if (matched) {
                setSelectedService(matched);
              } else {
                setSelectedService({
                  id: `srv_${srv.title.toLowerCase().replace(/\s+/g, '_')}`,
                  title: srv.title,
                  category: (srv.category.toLowerCase().includes('clean')
                    ? 'cleaning'
                    : srv.category.toLowerCase().includes('paint')
                    ? 'cleaning'
                    : srv.category.toLowerCase().includes('shift')
                    ? 'carpentry'
                    : 'plumbing') as any,
                  price: parseInt(srv.basePrice.replace(/\D/g, '')) || 299,
                  etaMinutes: 15,
                  rating: 4.9,
                  jobsCompleted: 142,
                  description: `Pre-vetted society technician for ${srv.title} with 15-minute dispatch SLA.`,
                });
              }
              pushScreen('SCR_TICK_05');
            }}
          />
        )}

        {/* ========================================================
            MODULE 08: SOCIETY LIVING HUB (BOTTOM TAB 2)
            ======================================================== */}
        {currentScreenId === 'SCR_SOC_01' && (
          <SocietyHubScreen
            onBack={navStack.length > 1 ? goBack : undefined}
            onOpenSearch={() => {
              setSearchInitialScope('Society');
              pushScreen('SCR_HOME_02');
            }}
            onOpenDailyStaff={() => pushScreen('SCR_STAFF_01')}
            onOpenGatePass={() => pushScreen('SCR_SOC_07')}
            onOpenAmenities={() => pushScreen('SCR_SOC_02')}
            onOpenNotices={() => pushScreen('SCR_SOC_03')}
            onOpenForum={() => pushScreen('SCR_SOC_04')}
            onOpenDirectory={() => pushScreen('SCR_SOC_05')}
            onOpenPinlessEntry={() => pushScreen('SCR_SOC_06')}
            onOpenMarketplace={() => pushScreen('SCR_MKT_01')}
          />
        )}

        {currentScreenId === 'SCR_SOC_02' && (
          <AmenityBookingScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SOC_03' && (
          <NoticesCircularsScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SOC_04' && (
          <SocietyForumScreen onBack={goBack} onNavigateTab={switchTab} />
        )}

        {currentScreenId === 'SCR_SOC_05' && (
          <IntercomDirectoryScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SOC_06' && (
          <PinlessEntryScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SOC_07' && (
          <VisitPassScreen
            onBack={goBack}
            onPreApproveGuest={() => pushScreen('SCR_GATE_02')}
            givenPasses={visitPassGiven}
          />
        )}

        {/* ========================================================
            MODULE 09: RESIDENT MARKETPLACE & PRE-LOVED CLASSIFIEDS
            ======================================================== */}
        {currentScreenId === 'SCR_MKT_01' && (
          <MarketplaceHubScreen
            items={marketplaceItems}
            onBack={goBack}
            onSelectItem={(item) => {
              setSelectedMarketplaceItem(item);
              pushScreen('SCR_MKT_03');
            }}
            onCreateListing={() => pushScreen('SCR_MKT_02')}
          />
        )}

        {currentScreenId === 'SCR_MKT_02' && (
          <CreateListingScreen
            onBack={goBack}
            onListingCreated={(item) => {
              setMarketplaceItems((prev) => [item, ...prev]);
              setSelectedMarketplaceItem(item);
              showToast(`✓ Published ${item.title}`);
              pushScreen('SCR_MKT_03');
            }}
          />
        )}

        {currentScreenId === 'SCR_MKT_03' && (
          <ListingDetailChatScreen
            item={selectedMarketplaceItem}
            onBack={goBack}
          />
        )}

        {/* ========================================================
            MODULE 07 & MODULE 11: RESIDENT, HOUSEHOLD & SETTINGS HUB
            ======================================================== */}
        {(currentScreenId === 'SCR_SETT_01' || currentScreenId === 'SCR_SETTING_01' || currentScreenId === 'SCR_SET_01') && (
          <HouseholdSettingsHubScreen
            activeFlat={activeFlat}
            onBack={goBack}
            onOpenFamily={() => pushScreen('SCR_SETT_02')}
            onOpenVehicles={() => pushScreen('SCR_SETT_03')}
            onOpenWrongParking={() => pushScreen('SCR_SETT_04')}
            onOpenSmartLock={() => pushScreen('SCR_SETT_05')}
            onOpenNotifications={() => pushScreen('SCR_SETT_06')}
            onOpenSecurityPreferences={() => pushScreen('SCR_SET_03')}
            onOpenStaffHub={() => pushScreen('SCR_STAFF_01')}
            onOpenBillsHub={() => resetTo('SCR_PAY_01')}
            onOpenFlatSwitcher={() => setShowFlatSheet(true)}
            onOpenActivityHistory={() => pushScreen('SCR_HOME_04')}
          />
        )}

        {currentScreenId === 'SCR_SET_02' && (
          <HouseholdMembersScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SET_03' && (
          <SecurityPreferencesScreen onBack={goBack} />
        )}

        {/* ========================================================
            MODULE 10: CRITICAL SAFETY, EMERGENCY SOS & INTERCOM
            ======================================================== */}
        {currentScreenId === 'SCR_SOS_01' && (
          <EmergencyHubScreen
            onBack={goBack}
            onTriggerSos={(type, isSilent) => {
              setActiveSosType(type);
              setIsSosSilent(isSilent);
              pushScreen('SCR_SOS_02');
            }}
            onOpenIntercom={() => pushScreen('SCR_SOS_04')}
            onOpenHelplines={() => pushScreen('SCR_SOS_05')}
          />
        )}

        {currentScreenId === 'SCR_SOS_02' && (
          <ActiveSosCountdownScreen
            emergencyType={activeSosType}
            isSilent={isSosSilent}
            onCancel={goBack}
            onCountdownComplete={() => pushScreen('SCR_SOS_03')}
          />
        )}

        {currentScreenId === 'SCR_SOS_03' && (
          <GuardDispatchLiveScreen
            emergencyType={activeSosType}
            onResolve={() => {
              showToast('✓ Emergency Incident Resolved');
              resetTo('SCR_HOME_01');
            }}
            onCallGuard={() => pushScreen('SCR_SOS_04')}
          />
        )}

        {currentScreenId === 'SCR_SOS_04' && (
          <GuardIntercomDialerScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SOS_05' && (
          <EmergencyHelplinesScreen onBack={goBack} />
        )}

        {/* ========================================================
            MODULE 11: HOUSEHOLD SUB-SCREENS
            ======================================================== */}

        {currentScreenId === 'SCR_SETT_02' && (
          <FamilyTenantGovernanceScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SETT_03' && (
          <VehicleRegistryScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SETT_04' && (
          <WrongParkingReportScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SETT_05' && (
          <SmartDoorLockScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_SETT_06' && (
          <NotificationSoundScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_HOME_02' && (
          <GlobalSearchScreen
            initialScope={searchInitialScope}
            activeFlat={activeFlat}
            tickets={tickets}
            marketplaceItems={marketplaceItems}
            serviceBookings={serviceBookings}
            onBack={goBack}
            onNavigateAction={(action: SearchNavigationAction, title: string) => {
              switch (action.type) {
                case 'service_category':
                  setServiceCatalogTarget({
                    categoryId: action.categoryId,
                    title: action.title,
                    subcategoryId: action.subcategoryId,
                  });
                  pushScreen('SCR_TICK_04');
                  return;
                case 'ticket':
                  setSelectedTicketId(action.ticketId);
                  pushScreen('SCR_TICK_03');
                  return;
                case 'create_ticket':
                  setSearchTicketDraft(action.prefillDescription);
                  pushScreen('SCR_TICK_02');
                  return;
                case 'visitor': {
                  const foundVisitor = SAMPLE_VISITORS.find((v) => v.id === action.visitorId);
                  if (foundVisitor) {
                    setSelectedVisitor(foundVisitor);
                    pushScreen('SCR_GATE_07');
                  } else {
                    pushScreen('SCR_GATE_01');
                  }
                  return;
                }
                case 'staff': {
                  const foundStaff = [...SAMPLE_HOUSEHOLD_STAFF, ...DIRECTORY_STAFF_CARDS].find(
                    (s) => s.id === action.staffId
                  );
                  if (foundStaff) {
                    setSelectedStaff(foundStaff);
                    pushScreen('SCR_STAFF_02');
                  } else {
                    pushScreen('SCR_STAFF_03');
                  }
                  return;
                }
                case 'marketplace_item': {
                  const foundListing = marketplaceItems.find((m) => m.id === action.itemId);
                  if (foundListing) {
                    setSelectedMarketplaceItem(foundListing);
                    pushScreen('SCR_MKT_03');
                  } else {
                    pushScreen('SCR_MKT_01');
                  }
                  return;
                }
                case 'payment':
                  setPayAmount(action.amount);
                  pushScreen(action.screenId || 'SCR_PAY_01');
                  return;
                case 'sos':
                  setActiveSosType(action.protocol);
                  pushScreen('SCR_SOS_01');
                  return;
                case 'flat_switcher':
                  setShowFlatSheet(true);
                  return;
                case 'screen':
                  if (action.screenId === 'SCR_TICK_04') setServiceCatalogTarget(null);
                  if (action.toast) showToast(action.toast);
                  else showToast(`Opening ${title}`);
                  pushScreen(action.screenId);
                  return;
              }
            }}
          />
        )}

        {currentScreenId === 'SCR_HOME_04' && (
          <ActivityTimelineScreen onBack={goBack} />
        )}

        {/* ========================================================
            MODULE 03: GATE PASS & VISITORS
            ======================================================== */}
        {currentScreenId === 'SCR_GATE_01' && (
          <GateOverviewScreen
            onBack={navStack.length > 1 ? goBack : undefined}
            onPreApproveGuest={() => pushScreen('SCR_GATE_02')}
            onDeliveryPass={() => pushScreen('SCR_GATE_04')}
            onCabPass={() => pushScreen('SCR_GATE_05')}
            onSelectVisitor={(v) => {
              setSelectedVisitor(v);
              pushScreen('SCR_GATE_07');
            }}
            onSimulateIncomingKnock={() => pushScreen('SCR_GATE_06')}
            onCallGuardKiosk={() => showToast('VoIP Line connected to Gate 1 Guard Kiosk')}
          />
        )}

        {currentScreenId === 'SCR_GATE_02' && (
          <PreApproveGuestScreen
            onBack={goBack}
            onSubmit={(data) => {
              setActiveGuestPass(data);
              setVisitPassGiven((prev) => [
                {
                  id: `vp_g_${Date.now()}`,
                  direction: 'given',
                  personName: data.guestName,
                  unitLabel: activeFlat.unit,
                  purpose:
                    data.guestType === 'party'
                      ? 'Group Event'
                      : data.guestType === 'contractor'
                      ? 'Technician / Contractor'
                      : 'Pre-Approved Guest',
                  dateStr: data.dateStr,
                  timeSlot: data.timeSlot,
                  vehicleNo: data.vehicleNo || undefined,
                  pinCode: String(Math.floor(100000 + Math.random() * 900000)),
                  status: 'approved',
                },
                ...prev,
              ]);
              pushScreen('SCR_GATE_03');
            }}
          />
        )}

        {currentScreenId === 'SCR_GATE_03' && (
          <GuestPassShareScreen
            passData={activeGuestPass}
            onClose={() => resetTo('SCR_GATE_01')}
          />
        )}

        {currentScreenId === 'SCR_GATE_04' && (
          <DeliveryPassScreen
            onBack={goBack}
            onPassActivated={(data) => {
              showToast(`Active: ${data.company} Express Pass (Claim PIN: ${data.claimPin})`);
              goBack();
            }}
          />
        )}

        {currentScreenId === 'SCR_GATE_05' && (
          <CabOverstayScreen
            onBack={goBack}
            onCabPassCreated={(cab) => {
              showToast(`Cab Pass issued for ${cab.cabNumber} (${cab.provider})`);
              goBack();
            }}
          />
        )}

        {currentScreenId === 'SCR_GATE_06' && (
          <IncomingGateKnockScreen
            onClose={goBack}
            onAllowEntry={() => {
              showToast('Visitor allowed at Gate 1');
              goBack();
            }}
            onDenyEntry={() => {
              showToast('Visitor denied entry');
              goBack();
            }}
            onCallGuard={() => showToast('Calling Gate 1 guard...')}
          />
        )}

        {currentScreenId === 'SCR_GATE_07' && (
          <VisitorDetailScreen
            visitor={selectedVisitor}
            onBack={goBack}
          />
        )}

        {/* ========================================================
            MODULE 04: DAILY STAFF & TURNSTILE
            ======================================================== */}
        {currentScreenId === 'SCR_STAFF_01' && (
          <StaffDashboardScreen
            onBack={navStack.length > 1 ? goBack : undefined}
            onSelectStaff={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_02');
            }}
            onBrowseDirectory={() => pushScreen('SCR_STAFF_03')}
            onAddNewStaff={() => pushScreen('SCR_STAFF_04')}
            onOpenLedger={() => pushScreen('SCR_STAFF_05')}
            onViewAttendance={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_07');
            }}
            onBookService={() => pushScreen('SCR_TICK_02')}
          />
        )}

        {currentScreenId === 'SCR_STAFF_02' && (
          <StaffProfileAttendanceScreen
            staff={selectedStaff}
            onBack={goBack}
            onOpenLedger={() => pushScreen('SCR_STAFF_05')}
            onMakePayment={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_06');
            }}
            onViewTransactions={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_08');
            }}
            onViewAttendance={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_07');
            }}
            onRemoveStaff={(staffId) => {
              showToast(`✓ Removed staff member from Flat 1204`);
            }}
          />
        )}

        {currentScreenId === 'SCR_STAFF_03' && (
          <CommunityStaffDirectoryScreen
            onBack={goBack}
            onSelectStaff={(staff) => {
              setSelectedStaff(staff);
              pushScreen('SCR_STAFF_02');
            }}
            onAddStaffToFlat={(staff) => {
              showToast(`✓ Linked ${staff.name} (${staff.role}) to Flat 1204`);
              goBack();
            }}
            onAddNewStaff={() => pushScreen('SCR_STAFF_04')}
            onBookCarpentry={() => pushScreen('SCR_TICK_02')}
          />
        )}

        {currentScreenId === 'SCR_STAFF_04' && (
          <AddStaffScreen
            onBack={goBack}
            onStaffAdded={(staffData) => {
              showToast(`✓ Staff member ${staffData.name} (${staffData.role}) added`);
              goBack();
            }}
          />
        )}

        {currentScreenId === 'SCR_STAFF_05' && (
          <StaffSalaryLedgerScreen onBack={goBack} />
        )}

        {currentScreenId === 'SCR_STAFF_06' && (
          <StaffPaymentScreen
            staff={selectedStaff}
            onBack={goBack}
            onViewTransactions={() => pushScreen('SCR_STAFF_08')}
            onPaymentSuccess={(newTx) => {
              setStaffTransactions((prev) => [newTx, ...prev]);
              showToast(`✓ Payment of ₹${newTx.amount.toLocaleString('en-IN')} recorded for ${newTx.staffName}`);
            }}
          />
        )}

        {currentScreenId === 'SCR_STAFF_07' && (
          <StaffAttendanceScreen
            staff={selectedStaff}
            onBack={goBack}
          />
        )}

        {currentScreenId === 'SCR_STAFF_08' && (
          <StaffTransactionsScreen
            staff={selectedStaff}
            transactions={staffTransactions.filter((tx) => tx.staffId === selectedStaff.id)}
            onBack={goBack}
            onMakePayment={() => pushScreen('SCR_STAFF_06')}
          />
        )}

        {/* ========================================================
            MODULE 05: FINANCIALS & SOCIETY DUES
            ======================================================== */}
        {currentScreenId === 'SCR_PAY_01' && (
          <FinancialHubScreen
            onBack={navStack.length > 1 ? goBack : undefined}
            onPayNow={(amount) => {
              setPayAmount(amount);
              pushScreen('SCR_PAY_03');
            }}
            onViewItemizedBill={() => pushScreen('SCR_PAY_02')}
            onOpenSmartMeter={() => pushScreen('SCR_PAY_04')}
            onOpenLedger={() => pushScreen('SCR_PAY_06')}
            onQuickRechargeEB={(amount) => {
              showToast(`Smart EB Meter credited with +₹${amount.toLocaleString()}!`);
            }}
          />
        )}

        {currentScreenId === 'SCR_PAY_02' && (
          <ItemizedBillScreen
            onBack={goBack}
            onProceedToPay={(amount) => {
              setPayAmount(amount);
              pushScreen('SCR_PAY_03');
            }}
          />
        )}

        {currentScreenId === 'SCR_PAY_03' && (
          <CheckoutGatewayScreen
            amount={payAmount}
            onBack={goBack}
            onPaymentSuccess={(receipt) => {
              setReceiptData(receipt);
              pushScreen('SCR_PAY_05');
            }}
          />
        )}

        {currentScreenId === 'SCR_PAY_04' && (
          <SmartMeterScreen
            onBack={goBack}
            onQuickRecharge={(amount) => {
              showToast(`₹${amount} recharged to Smart Meter via UPI!`);
            }}
          />
        )}

        {currentScreenId === 'SCR_PAY_05' && (
          <PaymentReceiptScreen
            receiptData={receiptData}
            onReturnToHub={() => resetTo('SCR_PAY_01')}
          />
        )}

        {currentScreenId === 'SCR_PAY_06' && (
          <AccountLedgerScreen onBack={goBack} />
        )}

        {/* ========================================================
            MODULE 06: HELPDESK & 15m EXPRESS SERVICES
            ======================================================== */}
        {currentScreenId === 'SCR_TICK_01' && (
          <HelpdeskHubScreen
            onBack={navStack.length > 1 ? goBack : undefined}
            tickets={tickets}
            onRaiseTicket={() => {
              setSearchTicketDraft('');
              pushScreen('SCR_TICK_02');
            }}
            onSelectTicket={(ticket) => {
              setSelectedTicketId(ticket.id);
              pushScreen('SCR_TICK_03');
            }}
            onOpenExpressServices={() => {
              setServiceCatalogTarget(null);
              pushScreen('SCR_TICK_04');
            }}
            onOpenSearch={() => {
              setSearchInitialScope('Tickets');
              pushScreen('SCR_HOME_02');
            }}
          />
        )}

        {currentScreenId === 'SCR_TICK_02' && (
          <CreateTicketScreen
            onBack={goBack}
            initialDescription={searchTicketDraft || undefined}
            onSubmitTicket={(data: TicketFormData) => {
              const created = createTicketFromForm(data);
              setTickets((prev) => [created, ...prev]);
              setSelectedTicketId(created.id);
              setSearchTicketDraft('');
              showToast(`Ticket #${created.id} logged with ${created.priority === 'emergency' ? '2h Priority' : '24h'} SLA`);
              pushScreen('SCR_TICK_03');
            }}
          />
        )}

        {currentScreenId === 'SCR_TICK_03' && (
          <TicketDetailSlaScreen
            ticket={selectedTicket}
            onBack={goBack}
            onProceedToSignoff={() => pushScreen('SCR_TICK_06')}
            onEscalate={() => showToast('Escalated to Association Secretary & President')}
            onAddComment={(ticketId, commentText, options) => {
              setTickets((prev) =>
                appendTicketCommentRecord(prev, ticketId, commentText, options)
              );
            }}
            onReopenTicket={(ticketId) => {
              setTickets((prev) =>
                updateTicketStatusRecord(
                  prev,
                  ticketId,
                  'open',
                  "Ticket's State has been changed from Resolved to Open (Re-opened by Resident)"
                )
              );
              showToast(`Ticket #${ticketId} re-opened with priority SLA`);
            }}
          />
        )}

        {currentScreenId === 'SCR_TICK_04' && (
          <ExpressServicesScreen
            onBack={goBack}
            unitLabel={activeFlat.unit}
            cartItems={serviceCart}
            onCartChange={setServiceCart}
            bookings={serviceBookings}
            initialCatalogTarget={serviceCatalogTarget}
            onOpenFlatSwitcher={() => setShowFlatSheet(true)}
            onOpenHelpdesk={() => pushScreen('SCR_TICK_01')}
            onOpenGateHub={() => pushScreen('SCR_GATE_01')}
            onSelectService={(service) => {
              setCheckoutCartItems([]);
              setCheckoutPromoCode('');
              setSelectedService(service);
              pushScreen('SCR_TICK_05');
            }}
            onCheckoutCart={(items, promoCode) => {
              setCheckoutCartItems(items);
              setCheckoutPromoCode(promoCode || '');
              const first = items[0];
              if (first) {
                setSelectedService({
                  id: first.id,
                  title: first.title,
                  category: first.category,
                  price: first.price,
                  etaMinutes: 15,
                  rating: 4.9,
                  jobsCompleted: 320,
                  description: first.bullets[0] || first.subtitle,
                });
              }
              pushScreen('SCR_TICK_05');
            }}
          />
        )}

        {currentScreenId === 'SCR_TICK_05' && (
          <BookServiceScreen
            service={selectedService}
            checkoutItems={checkoutCartItems}
            initialPromoCode={checkoutPromoCode}
            unitLabel={activeFlat.unit}
            onBack={goBack}
            onBookingConfirmed={(bookingData) => {
              const newBooking = createServiceBookingRecord(bookingData);
              setServiceBookings((prev) => [newBooking, ...prev]);
              if (checkoutCartItems.length > 0) {
                setServiceCart((prev) => filterOutCheckedOutCartItems(prev, checkoutCartItems));
                setCheckoutCartItems([]);
              }
              setCheckoutPromoCode('');
              showToast(`Booked ${newBooking.title} • ${newBooking.slotStr}`);
              goBack();
            }}
          />
        )}

        {currentScreenId === 'SCR_TICK_06' && (
          <TicketSignoffScreen
            ticket={selectedTicket}
            onBack={goBack}
            onSubmitSignoff={(reviewData) => {
              setTickets((prev) =>
                updateTicketStatusRecord(
                  prev,
                  reviewData.ticketId,
                  'resolved',
                  "Ticket's State has been changed from In Progress to Resolved",
                  reviewData.comment
                )
              );
              showToast(`Ticket #${reviewData.ticketId} closed successfully. Thank you!`);
              resetTo('SCR_TICK_01');
            }}
            onReopenTicket={() => {
              setTickets((prev) =>
                updateTicketStatusRecord(
                  prev,
                  selectedTicket.id,
                  'open',
                  "Ticket's State has been changed to Open (Re-opened by Resident)"
                )
              );
              showToast('Ticket marked as unresolved: Re-opened with priority SLA');
              goBack();
            }}
          />
        )}

        {/* ========================================================
            MODULE 01: AUTH & ONBOARDING (REACHED VIA FLAT SWITCHER)
            ======================================================== */}
        {currentScreenId === 'SCR_AUTH_01' && (
          <WelcomeMobileScreen
            onContinue={(phone) => {
              setOnboardingPhone(phone);
              pushScreen('SCR_AUTH_02');
            }}
            onBack={navStack.length > 1 ? goBack : undefined}
            initialPhone={onboardingPhone}
          />
        )}

        {currentScreenId === 'SCR_AUTH_02' && (
          <OtpVerificationScreen
            phoneNumber={onboardingPhone}
            onVerified={() => pushScreen('SCR_AUTH_03')}
            onBack={goBack}
          />
        )}

        {currentScreenId === 'SCR_AUTH_03' && (
          <SocietySearchScreen
            selectedSocietyId={onboardingSociety.id}
            onSelectSociety={(soc) => {
              setOnboardingSociety(soc);
              pushScreen('SCR_AUTH_04');
            }}
            onBack={goBack}
          />
        )}

        {currentScreenId === 'SCR_AUTH_04' && (
          <FlatSelectionScreen
            society={onboardingSociety}
            onSelectUnit={(unit) => {
              setOnboardingUnit(unit);
              pushScreen('SCR_AUTH_05');
            }}
            onBack={goBack}
          />
        )}

        {currentScreenId === 'SCR_AUTH_05' && (
          <DocumentUploadScreen
            unitInfo={onboardingUnit}
            societyName={onboardingSociety.name}
            onSubmitVerification={(data) => {
              setOnboardingRole(data.role);
              setOnboardingDocSubmitted(data.documentUploaded);
              pushScreen('SCR_AUTH_06');
            }}
            onSkipProvisional={(role) => {
              setOnboardingRole(role);
              setOnboardingDocSubmitted(false);
              pushScreen('SCR_AUTH_06');
            }}
            onBack={goBack}
          />
        )}

        {currentScreenId === 'SCR_AUTH_06' && (
          <ProvisionalAccessScreen
            societyName={onboardingSociety.name}
            unitInfo={onboardingUnit}
            role={onboardingRole}
            isDocumentSubmitted={onboardingDocSubmitted}
            onBack={goBack}
            onEnterApp={() => {
              setActiveFlat({
                id: `flat_${onboardingUnit.flatNumber}`,
                societyName: onboardingSociety.name,
                unit: `${onboardingUnit.tower} - Flat ${onboardingUnit.flatNumber}`,
                role: onboardingRole === 'owner' ? 'Owner Resident' : 'Tenant Resident',
                gateKey: 'GATE-PLH-9402',
              });
              showToast(`Welcome to ${onboardingSociety.name}!`);
              resetTo('SCR_HOME_01');
            }}
            onInviteFamily={() => {
              showToast('Invite link copied for family WhatsApp!');
            }}
          />
        )}
      </div>

      {/* ========================================================
          PERSISTENT APP BOTTOM NAVIGATION DOCK
          Visible ONLY on 5 Primary Hub Screens (hidesBottomBarWhenPushed)
          ======================================================== */}
      {shouldShowBottomNav ? (
        <AppBottomNav
          activeTab={getActiveTab()}
          onTabChange={switchTab}
        />
      ) : currentScreenId === 'SCR_SOC_04' ? null : (
        <div className="w-full h-6 flex items-center justify-center select-none bg-white dark:bg-[#070A11] shrink-0 border-t border-slate-100/40 dark:border-white/5">
          <div className="w-32 h-1 bg-black/40 dark:bg-white/40 rounded-full" />
        </div>
      )}

      {/* ========================================================
          GLOBAL OVERLAYS (FLAT SWITCHER & SOS)
          Anchored strictly inside phone viewport
          ======================================================== */}

      {/* Multi-Flat Switcher Bottom Sheet */}
      {showFlatSheet && (
        <MultiFlatSelectorSheet
          activeFlatId={activeFlat.id}
          onSelectFlat={(f) => {
            setActiveFlat(f);
            setShowFlatSheet(false);
            showToast(`Switched residence to ${f.unit}`);
          }}
          onClose={() => setShowFlatSheet(false)}
          onAddNewFlat={() => {
            setShowFlatSheet(false);
            pushScreen('SCR_AUTH_01');
          }}
        />
      )}

      {/* Emergency SOS Modal */}
      {showSosModal && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-5 text-left animate-in fade-in duration-200">
          <div className="w-full max-w-[340px] p-5 rounded-3xl bg-slate-900 border border-crimson-600/50 text-white shadow-2xl flex flex-col gap-4 relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-crimson-600/20 text-crimson-400 border border-crimson-600/40 flex items-center justify-center self-center pulse-ring">
              <ShieldAlert size={28} />
            </div>

            <div className="text-center">
              <h3 className="text-xl font-extrabold tracking-tight text-white">
                {sosTriggered ? 'SOS DISPATCH BROADCASTED' : 'EMERGENCY SOS ACTIVATING'}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {sosTriggered
                  ? 'Main gate security siren triggered. Guard dispatched to your unit.'
                  : `Triggering security siren at Gate 1 & 2 in ${sosCountdown}s...`}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-xs flex flex-col gap-1.5">
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>LOCATION:</span>
                <span className="text-white font-bold">{activeFlat.unit}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>SOCIETY:</span>
                <span className="text-white font-bold">{activeFlat.societyName}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {!sosTriggered ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowSosModal(false);
                    setSosTriggered(false);
                  }}
                  className="w-full h-11 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
                >
                  Cancel SOS False Alarm
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSosModal(false)}
                  className="w-full h-11 rounded-2xl bg-crimson-600 hover:bg-crimson-700 text-white font-bold text-xs transition-colors"
                >
                  Acknowledge & Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      </MobileDeviceFrame>
    </HomeServicesProvider>
  );
}

export default App;
