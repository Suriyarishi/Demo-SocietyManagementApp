import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { USER_FLATS, type FlatEntity } from '../../module02-home/MultiFlatSelectorSheet';
import type {
  AdminAuditLogEntry,
  BookingStatus,
  CancellationPolicyRecord,
  OfferCouponRecord,
  ProviderAssignmentRecord,
  ResidentServiceProfile,
  ServiceActorRole,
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
import {
  MOCK_CANCELLATION_POLICIES,
  MOCK_SEED_ADMIN_LOGS,
  MOCK_SEED_ASSIGNMENTS,
  MOCK_SEED_BOOKINGS,
  MOCK_SEED_CATEGORIES,
  MOCK_SEED_COMPLAINTS,
  MOCK_SEED_COUPONS,
  MOCK_SEED_GATE_VISITS,
  MOCK_SEED_NOTIFICATIONS,
  MOCK_SEED_PAYMENTS,
  MOCK_SEED_PROVIDERS,
  MOCK_SEED_QUOTES,
  MOCK_SEED_REVIEWS,
  MOCK_SEED_SERVICES,
  MOCK_SEED_SLOTS,
  MOCK_SEED_SUBCATEGORIES,
} from './mockSeedData';
import {
  deriveSocietyIdFromFlat,
  mapFlatEntityToResidentProfile,
  transitionBookingRecord,
} from './serviceEngine';

const STORE_STORAGE_KEY = 'huntlockdoor_services_module_v1';

interface HomeServicesStoreSnapshot {
  actorRole: ServiceActorRole;
  categories: ServiceCategoryRecord[];
  subcategories: ServiceSubcategoryRecord[];
  services: ServiceCatalogueRecord[];
  slots: ServiceSlotRecord[];
  providers: ServiceProviderRecord[];
  assignments: ProviderAssignmentRecord[];
  bookings: ServiceBookingEntity[];
  quotes: ServiceQuoteRecord[];
  payments: ServicePaymentRecord[];
  coupons: OfferCouponRecord[];
  reviews: ServiceReviewRecord[];
  complaints: ServiceComplaintRecord[];
  gateVisits: ServiceGateVisitRecord[];
  notifications: ServiceNotificationEvent[];
  adminAuditLogs: AdminAuditLogEntry[];
}

function getInitialSnapshot(): HomeServicesStoreSnapshot {
  const defaults: HomeServicesStoreSnapshot = {
    actorRole: 'RESIDENT',
    categories: MOCK_SEED_CATEGORIES,
    subcategories: MOCK_SEED_SUBCATEGORIES,
    services: MOCK_SEED_SERVICES,
    slots: MOCK_SEED_SLOTS,
    providers: MOCK_SEED_PROVIDERS,
    assignments: MOCK_SEED_ASSIGNMENTS,
    bookings: MOCK_SEED_BOOKINGS,
    quotes: MOCK_SEED_QUOTES,
    payments: MOCK_SEED_PAYMENTS,
    coupons: MOCK_SEED_COUPONS,
    reviews: MOCK_SEED_REVIEWS,
    complaints: MOCK_SEED_COMPLAINTS,
    gateVisits: MOCK_SEED_GATE_VISITS,
    notifications: MOCK_SEED_NOTIFICATIONS,
    adminAuditLogs: MOCK_SEED_ADMIN_LOGS,
  };

  if (typeof window === 'undefined' || !window.localStorage) {
    return defaults;
  }

  try {
    const raw = window.localStorage.getItem(STORE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<HomeServicesStoreSnapshot>;
    return {
      ...defaults,
      ...parsed,
      categories: parsed.categories?.length ? parsed.categories : defaults.categories,
      subcategories: parsed.subcategories?.length ? parsed.subcategories : defaults.subcategories,
      services: parsed.services?.length ? parsed.services : defaults.services,
      slots: parsed.slots?.length ? parsed.slots : defaults.slots,
      providers: parsed.providers?.length ? parsed.providers : defaults.providers,
      coupons: parsed.coupons?.length ? parsed.coupons : defaults.coupons,
    };
  } catch {
    return defaults;
  }
}

export interface HomeServicesContextValue {
  actorRole: ServiceActorRole;
  setActorRole: (role: ServiceActorRole) => void;
  activeFlat: FlatEntity;
  activeSocietyId: string;
  residentProfile: ResidentServiceProfile;
  categories: ServiceCategoryRecord[];
  activeSocietyCategories: ServiceCategoryRecord[];
  subcategories: ServiceSubcategoryRecord[];
  services: ServiceCatalogueRecord[];
  slots: ServiceSlotRecord[];
  providers: ServiceProviderRecord[];
  assignments: ProviderAssignmentRecord[];
  bookings: ServiceBookingEntity[];
  quotes: ServiceQuoteRecord[];
  payments: ServicePaymentRecord[];
  coupons: OfferCouponRecord[];
  cancellationPolicies: CancellationPolicyRecord[];
  reviews: ServiceReviewRecord[];
  complaints: ServiceComplaintRecord[];
  gateVisits: ServiceGateVisitRecord[];
  notifications: ServiceNotificationEvent[];
  unreadNotificationCount: number;
  adminAuditLogs: AdminAuditLogEntry[];
  /** Syncs a newly confirmed booking created in external/legacy flows into unified store */
  upsertBookingEntity: (booking: ServiceBookingEntity) => void;
  /** Safe 22-state FSM booking transition with audit trail & notification emit */
  transitionBooking: (
    bookingId: string,
    nextStatus: BookingStatus,
    reason?: string,
    overrideRole?: ServiceActorRole | 'SYSTEM'
  ) => { ok: boolean; error?: string };
  toggleCategoryForSociety: (categoryId: string, societyId: string) => void;
  markNotificationRead: (eventId: string) => void;
  emitNotification: (event: Omit<ServiceNotificationEvent, 'event_id' | 'created_at' | 'delivery_status'>) => void;
  resetDemoStore: () => void;
}

const HomeServicesContext = createContext<HomeServicesContextValue | null>(null);

interface HomeServicesProviderProps {
  activeFlat?: FlatEntity;
  children: React.ReactNode;
}

export const HomeServicesProvider: React.FC<HomeServicesProviderProps> = ({
  activeFlat = USER_FLATS[0],
  children,
}) => {
  const [snapshot, setSnapshot] = useState<HomeServicesStoreSnapshot>(getInitialSnapshot);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // Ignore storage quota errors in embedded previews
    }
  }, [snapshot]);

  const activeSocietyId = useMemo(() => deriveSocietyIdFromFlat(activeFlat), [activeFlat]);
  const residentProfile = useMemo(
    () => mapFlatEntityToResidentProfile(activeFlat),
    [activeFlat]
  );

  const activeSocietyCategories = useMemo(
    () =>
      snapshot.categories
        .filter((cat) => cat.is_active && cat.society_ids.includes(activeSocietyId))
        .sort((a, b) => a.display_order - b.display_order),
    [snapshot.categories, activeSocietyId]
  );

  const unreadNotificationCount = useMemo(
    () =>
      snapshot.notifications.filter(
        (n) => n.recipient_role === snapshot.actorRole && !n.read_at
      ).length,
    [snapshot.notifications, snapshot.actorRole]
  );

  const setActorRole = (actorRole: ServiceActorRole) => {
    setSnapshot((prev) => ({ ...prev, actorRole }));
  };

  const upsertBookingEntity = (booking: ServiceBookingEntity) => {
    setSnapshot((prev) => {
      const byId = prev.bookings.some(
        (b) => b.booking_id === booking.booking_id || b.idempotency_key === booking.idempotency_key
      );
      if (byId) {
        return {
          ...prev,
          bookings: prev.bookings.map((b) =>
            b.booking_id === booking.booking_id ? booking : b
          ),
        };
      }
      return { ...prev, bookings: [booking, ...prev.bookings] };
    });
  };

  const emitNotification: HomeServicesContextValue['emitNotification'] = (event) => {
    const now = new Date().toISOString();
    const record: ServiceNotificationEvent = {
      ...event,
      event_id: `evt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      delivery_status: 'DELIVERED',
      created_at: now,
      delivered_at: now,
    };
    setSnapshot((prev) => ({
      ...prev,
      notifications: [record, ...prev.notifications],
    }));
  };

  const transitionBooking: HomeServicesContextValue['transitionBooking'] = (
    bookingId,
    nextStatus,
    reason,
    overrideRole
  ) => {
    const target = snapshot.bookings.find((b) => b.booking_id === bookingId);
    if (!target) return { ok: false, error: 'Booking not found' };

    const role = overrideRole ?? snapshot.actorRole;
    const actorId =
      role === 'ADMIN'
        ? 'adm_ops'
        : role === 'PROVIDER'
        ? target.provider_id || 'prv_kishore'
        : role === 'SECURITY'
        ? 'grd_ratan'
        : target.resident_id;

    const result = transitionBookingRecord(target, nextStatus, actorId, role, reason);
    if (!result.ok) {
      return { ok: false, error: 'error' in result ? result.error : 'Invalid transition' };
    }

    setSnapshot((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.booking_id === bookingId ? result.booking : b)),
    }));
    return { ok: true };
  };

  const toggleCategoryForSociety = (categoryId: string, societyId: string) => {
    setSnapshot((prev) => {
      const updatedCategories = prev.categories.map((cat) => {
        if (cat.category_id !== categoryId) return cat;
        const enabled = cat.society_ids.includes(societyId);
        return {
          ...cat,
          society_ids: enabled
            ? cat.society_ids.filter((id) => id !== societyId)
            : [...cat.society_ids, societyId],
          updated_at: new Date().toISOString(),
        };
      });

      const audit: AdminAuditLogEntry = {
        audit_id: `adm_${Date.now()}`,
        actor_id: 'adm_ops',
        actor_role: 'ADMIN',
        action: 'TOGGLE_SOCIETY_CATEGORY',
        entity_type: 'ServiceCategory',
        entity_id: categoryId,
        new_value: societyId,
        timestamp: new Date().toISOString(),
      };

      return {
        ...prev,
        categories: updatedCategories,
        adminAuditLogs: [audit, ...prev.adminAuditLogs],
      };
    });
  };

  const markNotificationRead = (eventId: string) => {
    const now = new Date().toISOString();
    setSnapshot((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.event_id === eventId && !n.read_at ? { ...n, read_at: now } : n
      ),
    }));
  };

  const resetDemoStore = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORE_STORAGE_KEY);
    }
    setSnapshot(getInitialSnapshot());
  };

  const value: HomeServicesContextValue = {
    actorRole: snapshot.actorRole,
    setActorRole,
    activeFlat,
    activeSocietyId,
    residentProfile,
    categories: snapshot.categories,
    activeSocietyCategories,
    subcategories: snapshot.subcategories,
    services: snapshot.services,
    slots: snapshot.slots,
    providers: snapshot.providers,
    assignments: snapshot.assignments,
    bookings: snapshot.bookings,
    quotes: snapshot.quotes,
    payments: snapshot.payments,
    coupons: snapshot.coupons,
    cancellationPolicies: MOCK_CANCELLATION_POLICIES,
    reviews: snapshot.reviews,
    complaints: snapshot.complaints,
    gateVisits: snapshot.gateVisits,
    notifications: snapshot.notifications,
    unreadNotificationCount,
    adminAuditLogs: snapshot.adminAuditLogs,
    upsertBookingEntity,
    transitionBooking,
    toggleCategoryForSociety,
    markNotificationRead,
    emitNotification,
    resetDemoStore,
  };

  return (
    <HomeServicesContext.Provider value={value}>
      {children}
    </HomeServicesContext.Provider>
  );
};

export function useOptionalHomeServices(): HomeServicesContextValue | null {
  return useContext(HomeServicesContext);
}

export function useHomeServices(): HomeServicesContextValue {
  const ctx = useContext(HomeServicesContext);
  if (!ctx) {
    throw new Error('useHomeServices must be used inside HomeServicesProvider');
  }
  return ctx;
}
