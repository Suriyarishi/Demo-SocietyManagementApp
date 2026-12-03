/**
 * Home Services Rules Engine, 22-State FSM & Mock API Contracts
 * Implements validations and transitions specified in Sections 3–22.
 */
import React from 'react';
import type { FlatEntity } from '../../module02-home/MultiFlatSelectorSheet';
import {
  CarpentryHammer3D,
  LegalAgreement3D,
  MoverTruck3D,
  PaintRoller3D,
  PlumbingWrench3D,
  type Icon3DProps,
} from '../../../components/3d/Module3DIcons';
import {
  AcUnit3D,
  ApplianceCombo3D,
  ElectricianTool3D,
  FestiveDecor3D,
  HomeCleanBucket3D,
  HomeImprove3D,
  InstantBolt3D,
  LaundryBasket3D,
  PestControl3D,
  SofaClean3D,
} from './HomeServices3DIcons';
import type {
  BookingStatus,
  BookingStatusAuditEntry,
  CancellationPolicyRecord,
  OfferCouponRecord,
  PricingCalculationResult,
  ResidentServiceProfile,
  ServiceActorRole,
  ServiceBookingEntity,
  ServiceCatalogueRecord,
  ServicePermissionAction,
} from './schema';

/** Maps Hunt Lockdoor FlatEntity societyName to canonical Society ID */
export function deriveSocietyIdFromFlat(flat: FlatEntity): string {
  const name = flat.societyName.toLowerCase();
  if (name.includes('sobha')) return 'soc_sobha';
  if (name.includes('godrej')) return 'soc_godrej';
  return 'soc_prestige';
}

/** Reuses authenticated Resident FlatEntity instead of duplicating flat identity */
export function mapFlatEntityToResidentProfile(
  flat: FlatEntity,
  residentId = 'res_suriya'
): ResidentServiceProfile {
  const towerPart = flat.unit.includes('-') ? flat.unit.split('-')[0].trim() : undefined;
  return {
    resident_id: residentId,
    resident_name: 'Suriya K',
    resident_phone: '+91 98765 43210',
    society_id: deriveSocietyIdFromFlat(flat),
    society_name: flat.societyName,
    tower_id: towerPart,
    flat_id: flat.id,
    flat_number: flat.unit,
    service_address: `${flat.unit}, ${flat.societyName}, ${flat.locality}`,
    flat_status: flat.status,
  };
}

/** Section 10: Strict 22-State Finite State Machine Transition Map */
export const ALLOWED_BOOKING_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  DRAFT: ['SLOT_HELD', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  SLOT_HELD: ['PENDING_CONFIRMATION', 'DRAFT', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  PENDING_CONFIRMATION: ['CONFIRMED', 'SLOT_HELD', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  CONFIRMED: ['ASSIGNMENT_PENDING', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  ASSIGNMENT_PENDING: ['PROVIDER_ASSIGNED', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  PROVIDER_ASSIGNED: ['PROVIDER_ACCEPTED', 'PROVIDER_REJECTED', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  PROVIDER_ACCEPTED: ['PROVIDER_ON_THE_WAY', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_PROVIDER', 'CANCELLED_BY_ADMIN'],
  PROVIDER_REJECTED: ['ASSIGNMENT_PENDING', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_ADMIN'],
  RESCHEDULE_REQUESTED: ['RESCHEDULED', 'CONFIRMED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  RESCHEDULED: ['ASSIGNMENT_PENDING', 'PROVIDER_ASSIGNED', 'PROVIDER_ACCEPTED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  PROVIDER_ON_THE_WAY: ['PROVIDER_ARRIVED', 'NO_SHOW', 'CANCELLED_BY_PROVIDER', 'CANCELLED_BY_ADMIN'],
  PROVIDER_ARRIVED: ['WORK_IN_PROGRESS', 'QUOTE_PENDING', 'NO_SHOW', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  QUOTE_PENDING: ['QUOTE_APPROVED', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  QUOTE_APPROVED: ['WORK_IN_PROGRESS', 'CANCELLED_BY_RESIDENT', 'CANCELLED_BY_ADMIN'],
  WORK_IN_PROGRESS: ['COMPLETION_PENDING', 'QUOTE_PENDING', 'DISPUTED', 'CANCELLED_BY_ADMIN'],
  COMPLETION_PENDING: ['COMPLETED', 'DISPUTED', 'WORK_IN_PROGRESS'],
  COMPLETED: ['DISPUTED'], // Strictly requires authorised dispute rather than reverting to WIP
  CANCELLED_BY_RESIDENT: [],
  CANCELLED_BY_ADMIN: [],
  CANCELLED_BY_PROVIDER: ['ASSIGNMENT_PENDING', 'RESCHEDULE_REQUESTED'],
  NO_SHOW: ['ASSIGNMENT_PENDING', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_ADMIN'],
  DISPUTED: ['COMPLETED', 'CANCELLED_BY_ADMIN'],
};

export function canTransitionBookingStatus(from: BookingStatus, to: BookingStatus): boolean {
  if (from === to) return true;
  return ALLOWED_BOOKING_TRANSITIONS[from]?.includes(to) ?? false;
}

export function transitionBookingRecord(
  booking: ServiceBookingEntity,
  nextStatus: BookingStatus,
  actorId: string,
  actorRole: ServiceActorRole | 'SYSTEM',
  reason?: string,
  timestamp = new Date().toISOString()
): { ok: true; booking: ServiceBookingEntity } | { ok: false; error: string } {
  if (!canTransitionBookingStatus(booking.booking_status, nextStatus)) {
    return {
      ok: false,
      error: `Illegal status transition: ${booking.booking_status} -> ${nextStatus}`,
    };
  }

  const auditEntry: BookingStatusAuditEntry = {
    audit_id: `aud_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    booking_id: booking.booking_id,
    actor_id: actorId,
    actor_role: actorRole,
    previous_status: booking.booking_status,
    new_status: nextStatus,
    reason,
    timestamp,
  };

  return {
    ok: true,
    booking: {
      ...booking,
      booking_status: nextStatus,
      status_history: [...booking.status_history, auditEntry],
      updated_at: timestamp,
    },
  };
}

/** Section 22: Role-Based Permissions & Data Isolation Matrix */
export const PERMISSION_MATRIX: Record<
  ServiceActorRole,
  Partial<Record<ServicePermissionAction, boolean>>
> = {
  RESIDENT: {
    BROWSE_ACTIVE_SERVICES: true,
    CREATE_BOOKING: true,
    VIEW_OWN_BOOKING: true,
    APPROVE_QUOTATION: true,
    VIEW_PAYMENT_DETAILS: true,
    SUBMIT_REVIEW: true,
    RESOLVE_COMPLAINT: false, // Residents file own complaints; only Admin resolves
  },
  PROVIDER: {
    VIEW_OWN_BOOKING: true, // Assigned jobs only
    ACCEPT_ASSIGNED_JOB: true,
    SUBMIT_QUOTATION: true,
    UPDATE_JOB_PROGRESS: true,
    VIEW_PAYMENT_DETAILS: true, // Limited settlement only
    VERIFY_GATE_ENTRY: true, // Check-in request only
    RESOLVE_COMPLAINT: true, // Respond if assigned
  },
  ADMIN: {
    BROWSE_ACTIVE_SERVICES: true,
    CREATE_BOOKING: true,
    VIEW_OWN_BOOKING: true,
    VIEW_ALL_BOOKINGS: true,
    CHANGE_CATALOGUE: true,
    ACCEPT_ASSIGNED_JOB: true, // Override
    SUBMIT_QUOTATION: true,
    UPDATE_JOB_PROGRESS: true,
    VIEW_PAYMENT_DETAILS: true,
    VERIFY_GATE_ENTRY: true,
    RESOLVE_COMPLAINT: true,
  },
  SECURITY: {
    VERIFY_GATE_ENTRY: true,
  },
};

export function canActorPerform(
  role: ServiceActorRole,
  action: ServicePermissionAction
): boolean {
  return Boolean(PERMISSION_MATRIX[role]?.[action]);
}

/** Section 13 & Section 3: Server-style coupon validation and payable calculation */
export function calculateServicePricing(params: {
  baseAmount: number;
  inspectionFee?: number;
  taxRate?: number;
  coupon?: OfferCouponRecord | null;
  societyId: string;
  categoryId?: string;
  serviceId?: string;
  residentCouponUsageCount?: number;
  nowDate?: string;
}): PricingCalculationResult {
  const base = Math.max(0, Math.round(params.baseAmount));
  const inspection = Math.max(0, Math.round(params.inspectionFee ?? 0));
  const effectiveSubtotal = base > 0 ? base : inspection;
  const taxRate = params.taxRate ?? 18;
  const today = params.nowDate ?? '2026-12-03';

  let discount = 0;
  let couponValid = true;
  let couponMessage: string | undefined;
  let appliedCoupon: OfferCouponRecord | undefined;

  if (params.coupon) {
    const c = params.coupon;
    if (c.offer_status !== 'ACTIVE' || today < c.valid_from || today > c.valid_until) {
      couponValid = false;
      couponMessage = `Coupon ${c.coupon_code} has expired or is inactive.`;
    } else if (c.used_count >= c.usage_limit) {
      couponValid = false;
      couponMessage = `Coupon ${c.coupon_code} usage limit reached.`;
    } else if ((params.residentCouponUsageCount ?? 0) >= c.per_resident_limit) {
      couponValid = false;
      couponMessage = `Per-resident limit reached for ${c.coupon_code}.`;
    } else if (c.society_ids && !c.society_ids.includes(params.societyId)) {
      couponValid = false;
      couponMessage = `Coupon ${c.coupon_code} is not valid for your society.`;
    } else if (
      c.applicable_category_ids &&
      params.categoryId &&
      !c.applicable_category_ids.includes(params.categoryId)
    ) {
      couponValid = false;
      couponMessage = `Coupon ${c.coupon_code} does not apply to this category.`;
    } else if (
      c.applicable_service_ids &&
      params.serviceId &&
      !c.applicable_service_ids.includes(params.serviceId)
    ) {
      couponValid = false;
      couponMessage = `Coupon ${c.coupon_code} does not apply to this service.`;
    } else if (effectiveSubtotal < c.minimum_order_value) {
      couponValid = false;
      couponMessage = `Minimum order ₹${c.minimum_order_value} required for ${c.coupon_code}.`;
    } else {
      const rawDiscount =
        c.discount_type === 'PERCENTAGE'
          ? Math.round((effectiveSubtotal * c.discount_value) / 100)
          : c.discount_value;
      const capped = c.maximum_discount ? Math.min(rawDiscount, c.maximum_discount) : rawDiscount;
      discount = Math.min(effectiveSubtotal, Math.max(0, capped));
      appliedCoupon = c;
      couponMessage = `Applied ${c.coupon_code} (-₹${discount})`;
    }
  }

  const discountedBase = Math.max(0, effectiveSubtotal - discount);
  const tax = Math.round((discountedBase * taxRate) / 100);
  const payable = discountedBase + tax;

  return {
    base_amount: base,
    inspection_fee: inspection,
    discount_amount: discount,
    tax_amount: tax,
    payable_amount: payable,
    coupon_valid: couponValid,
    coupon_message: couponMessage,
    applied_coupon: appliedCoupon,
  };
}

/** Section 11: Calculate Cancellation Fee and Refund before confirming cancellation */
export function calculateCancellationOutcome(
  policy: CancellationPolicyRecord | undefined,
  booking: ServiceBookingEntity,
  hoursUntilSlot: number
): { cancellationFee: number; refundAmount: number; isFreeWindow: boolean } {
  const paidAmount = booking.payment_status === 'SUCCESS' ? booking.payable_amount : 0;
  if (!policy || !policy.is_active) {
    return { cancellationFee: 0, refundAmount: paidAmount, isFreeWindow: true };
  }

  // Late fee applies if work started or within cutoff window
  const workStarted =
    booking.booking_status === 'PROVIDER_ARRIVED' ||
    booking.booking_status === 'WORK_IN_PROGRESS' ||
    booking.booking_status === 'QUOTE_PENDING';

  const isFreeWindow = !workStarted && hoursUntilSlot >= policy.free_cancellation_cutoff_hours;
  if (isFreeWindow) {
    return { cancellationFee: 0, refundAmount: paidAmount, isFreeWindow: true };
  }

  const rawFee =
    policy.cancellation_fee_type === 'PERCENTAGE'
      ? Math.round((paidAmount * policy.cancellation_fee_value) / 100)
      : policy.cancellation_fee_value;

  const cancellationFee = Math.min(paidAmount, rawFee);
  const refundAmount = Math.max(0, paidAmount - cancellationFee);
  return { cancellationFee, refundAmount, isFreeWindow: false };
}

/** Section 3: Transparent pricing copy helper (never frame starting price as guaranteed fixed) */
export function formatServicePricingSummary(service: ServiceCatalogueRecord): {
  primaryLabel: string;
  secondaryNote: string;
  isEstimate: boolean;
} {
  switch (service.pricing_type) {
    case 'FIXED':
      return {
        primaryLabel: `₹${(service.base_price ?? 0).toLocaleString('en-IN')}`,
        secondaryNote: 'Fixed Price',
        isEstimate: false,
      };
    case 'STARTING_FROM':
      return {
        primaryLabel: `Starts ₹${(service.base_price ?? 0).toLocaleString('en-IN')}`,
        secondaryNote: 'Starting estimate',
        isEstimate: true,
      };
    case 'INSPECTION_REQUIRED':
      return {
        primaryLabel: `₹${(service.inspection_fee ?? service.base_price ?? 0).toLocaleString('en-IN')}`,
        secondaryNote: 'Inspection fee • Quote after check',
        isEstimate: true,
      };
    case 'QUOTATION':
    default:
      return {
        primaryLabel: service.inspection_fee ? `₹${service.inspection_fee}` : 'Free Survey',
        secondaryNote: 'Custom Quotation',
        isEstimate: true,
      };
  }
}

export function resolveCategoryIcon3D(iconKey?: string): React.FC<Icon3DProps> {
  switch (iconKey) {
    case 'cleaning':
      return HomeCleanBucket3D;
    case 'ac':
      return AcUnit3D;
    case 'appliance':
      return ApplianceCombo3D;
    case 'electrical':
      return ElectricianTool3D;
    case 'plumbing':
      return PlumbingWrench3D;
    case 'carpentry':
      return CarpentryHammer3D;
    case 'painting':
      return PaintRoller3D;
    case 'pest':
      return PestControl3D;
    case 'sofa':
      return SofaClean3D;
    case 'movers':
      return MoverTruck3D;
    case 'improve':
      return HomeImprove3D;
    case 'laundry':
      return LaundryBasket3D;
    case 'instant':
      return InstantBolt3D;
    case 'legal':
      return LegalAgreement3D;
    case 'festive':
      return FestiveDecor3D;
    default:
      return HomeCleanBucket3D;
  }
}
