/**
 * Canonical Domain Schema for the Home Services Module
 * Aligned with NoBrokerHood – Home Services Module Functional Specification (Sections 1–22).
 * Pure data contracts — independent of UI rendering.
 */

export type ServiceActorRole = 'RESIDENT' | 'PROVIDER' | 'ADMIN' | 'SECURITY';

export type PricingType =
  | 'FIXED'
  | 'STARTING_FROM'
  | 'INSPECTION_REQUIRED'
  | 'QUOTATION';

export type MaterialChargeType = 'INCLUDED' | 'EXTRA' | 'AS_PER_USAGE';

export type SlotStatus = 'OPEN' | 'FULL' | 'BLOCKED';

export type ProviderType = 'INDIVIDUAL' | 'COMPANY' | 'INTERNAL_TEAM';

export type VerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED';

export type AvailabilityStatus = 'AVAILABLE' | 'BUSY' | 'OFFLINE';

export type QuoteStatus = 'DRAFT' | 'SENT' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

export type PaymentMethod =
  | 'UPI'
  | 'CARD'
  | 'NETBANKING'
  | 'WALLET'
  | 'CASH'
  | 'OTHER';

export type PaymentStatus =
  | 'INITIATED'
  | 'PENDING'
  | 'SUCCESS'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED';

/** Complete 22-state Booking Lifecycle (Section 10) */
export type BookingStatus =
  | 'DRAFT'
  | 'SLOT_HELD'
  | 'PENDING_CONFIRMATION'
  | 'CONFIRMED'
  | 'ASSIGNMENT_PENDING'
  | 'PROVIDER_ASSIGNED'
  | 'PROVIDER_ACCEPTED'
  | 'PROVIDER_REJECTED'
  | 'RESCHEDULE_REQUESTED'
  | 'RESCHEDULED'
  | 'PROVIDER_ON_THE_WAY'
  | 'PROVIDER_ARRIVED'
  | 'WORK_IN_PROGRESS'
  | 'QUOTE_PENDING'
  | 'QUOTE_APPROVED'
  | 'COMPLETION_PENDING'
  | 'COMPLETED'
  | 'CANCELLED_BY_RESIDENT'
  | 'CANCELLED_BY_ADMIN'
  | 'CANCELLED_BY_PROVIDER'
  | 'NO_SHOW'
  | 'DISPUTED';

/** Section 2: Main Category Record */
export interface ServiceCategoryRecord {
  category_id: string;
  category_name: string;
  category_description?: string;
  category_icon_key?: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
  /** True for optional operator catalogue groups (Rental/Legal, Festive, Instant) */
  is_operator_group?: boolean;
  /** Optional promotional label shown on discovery grid */
  promo_badge?: string;
  /** Society IDs where this category is enabled by Admin */
  society_ids: string[];
  created_at: string;
  updated_at: string;
}

/** Section 2.2: Subcategory Record */
export interface ServiceSubcategoryRecord {
  subcategory_id: string;
  category_id: string;
  subcategory_name: string;
  description?: string;
  image_url?: string;
  is_active: boolean;
  display_order: number;
}

/** Section 3: Bookable Service Catalogue Record */
export interface ServiceCatalogueRecord {
  service_id: string;
  category_id: string;
  subcategory_id: string;
  service_name: string;
  service_description: string;
  image_url?: string;
  included_items: string[];
  excluded_items: string[];
  estimated_duration_minutes?: number;
  pricing_type: PricingType;
  base_price?: number;
  inspection_fee?: number;
  tax_rate?: number;
  material_charge_type: MaterialChargeType;
  cancellation_policy_id?: string;
  service_area_ids: string[];
  is_active: boolean;
  rating?: number;
  reviews_label?: string;
  created_at: string;
  updated_at: string;
}

/** Section 4: Resident, Registered Flat & Society Pre-Fill Record */
export interface ResidentServiceProfile {
  resident_id: string;
  resident_name: string;
  resident_phone: string;
  society_id: string;
  society_name: string;
  tower_id?: string;
  flat_id: string;
  flat_number: string;
  service_address: string;
  flat_status: 'verified' | 'provisional';
  alternate_contact_name?: string;
  alternate_contact_phone?: string;
  access_instructions?: string;
}

/** Section 6: Date, Time Slot & Availability Record */
export interface ServiceSlotRecord {
  slot_id: string;
  service_id?: string;
  category_id?: string;
  provider_id?: string;
  service_area_id: string;
  slot_date: string; // YYYY-MM-DD
  start_time: string; // e.g., "09:00 AM"
  end_time: string; // e.g., "11:00 AM"
  capacity: number;
  booked_count: number;
  slot_status: SlotStatus;
  blackout_reason?: string;
  /** Temporary hold expiry ISO timestamp when checkout is in progress */
  held_until?: string;
}

/** Section 7: Service Provider Record */
export interface ServiceProviderRecord {
  provider_id: string;
  provider_name: string;
  provider_type: ProviderType;
  phone_number: string;
  service_category_ids: string[];
  service_area_ids: string[];
  society_ids?: string[];
  verification_status: VerificationStatus;
  availability_status: AvailabilityStatus;
  rating?: number;
  is_active: boolean;
}

/** Section 7: Provider Assignment Audit Record */
export interface ProviderAssignmentRecord {
  assignment_id: string;
  booking_id: string;
  provider_id: string;
  assigned_by: string;
  assigned_at: string;
  provider_response: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'TIMED_OUT';
  response_at?: string;
  rejection_reason?: string;
  reassignment_count: number;
}

/** Section 8: Quotation Line Item & Quote Record */
export interface QuoteMaterialItem {
  item_name: string;
  quantity: number;
  unit_price: number;
}

export interface ServiceQuoteRecord {
  quote_id: string;
  booking_id: string;
  provider_id: string;
  inspection_fee?: number;
  labour_charge: number;
  material_items?: QuoteMaterialItem[];
  discount?: number;
  tax_amount?: number;
  total_amount: number;
  quote_status: QuoteStatus;
  resident_response_at?: string;
  notes?: string;
}

/** Section 9: Payment & Refund Record */
export interface ServicePaymentRecord {
  payment_id: string;
  booking_id: string;
  resident_id: string;
  amount: number;
  discount_amount?: number;
  tax_amount?: number;
  additional_amount?: number;
  payable_amount: number;
  payment_method: PaymentMethod;
  gateway_reference?: string;
  payment_status: PaymentStatus;
  paid_at?: string;
  collector_reference?: string;
  refund_reference?: string;
  refund_amount?: number;
  receipt_url?: string;
}

/** Section 10: Status Transition Audit Entry */
export interface BookingStatusAuditEntry {
  audit_id: string;
  booking_id: string;
  actor_id: string;
  actor_role: ServiceActorRole | 'SYSTEM';
  previous_status: BookingStatus | null;
  new_status: BookingStatus;
  reason?: string;
  timestamp: string;
}

/** Section 11: Cancellation Policy, Cancellation & Reschedule Requests */
export interface CancellationPolicyRecord {
  cancellation_policy_id: string;
  policy_name: string;
  /** Hours before slot start when cancellation is free */
  free_cancellation_cutoff_hours: number;
  cancellation_fee_type: 'FIXED' | 'PERCENTAGE';
  cancellation_fee_value: number;
  refund_percentage: number;
  policy_description: string;
  is_active: boolean;
}

export interface CancellationRequestRecord {
  cancellation_id: string;
  booking_id: string;
  requested_by: string;
  cancellation_reason: string;
  cancellation_fee: number;
  refund_amount: number;
  approval_status: 'PENDING' | 'APPROVED' | 'PROCESSED';
  requested_at: string;
  processed_at?: string;
}

export interface RescheduleRequestRecord {
  reschedule_id: string;
  booking_id: string;
  old_slot_id: string;
  requested_slot_id: string;
  requested_by: string;
  reason: string;
  approval_status: 'PENDING' | 'APPROVED' | 'REJECTED';
  created_at: string;
  resolved_at?: string;
}

/** Section 12: Rating/Review & Linked Service Complaint */
export interface ServiceReviewRecord {
  review_id: string;
  booking_id: string;
  resident_id: string;
  provider_id: string;
  rating: 1 | 2 | 3 | 4 | 5;
  review_text: string;
  review_photos?: string[];
  created_at: string;
  moderation_status: 'PUBLISHED' | 'FLAGGED' | 'HIDDEN';
}

export interface ServiceComplaintRecord {
  complaint_id: string;
  booking_id: string;
  resident_id: string;
  complaint_type: string;
  description: string;
  attachments?: string[];
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assigned_admin_id?: string;
  complaint_status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'CLOSED';
  resolution_note?: string;
  created_at: string;
  resolved_at?: string;
}

/** Section 13: Offers & Coupon Record */
export interface OfferCouponRecord {
  offer_id: string;
  offer_name: string;
  description: string;
  coupon_code: string;
  discount_type: 'PERCENTAGE' | 'FIXED';
  discount_value: number;
  minimum_order_value: number;
  maximum_discount?: number;
  valid_from: string;
  valid_until: string;
  applicable_category_ids?: string[];
  applicable_service_ids?: string[];
  society_ids?: string[];
  usage_limit: number;
  used_count: number;
  per_resident_limit: number;
  offer_status: 'ACTIVE' | 'PAUSED' | 'EXPIRED';
}

/** Section 14: Admin Operations Audit Log */
export interface AdminAuditLogEntry {
  audit_id: string;
  actor_id: string;
  actor_role: ServiceActorRole;
  action: string;
  entity_type: string;
  entity_id: string;
  old_value?: string;
  new_value?: string;
  reason?: string;
  timestamp: string;
}

/** Section 15: Security / Gate Management Integration Record */
export interface ServiceGateVisitRecord {
  visit_id: string;
  booking_id: string;
  booking_reference: string;
  society_id: string;
  flat_id: string;
  flat_number: string;
  provider_id: string;
  provider_name: string;
  provider_phone: string;
  expected_visit_date: string;
  expected_arrival_window: string;
  authorisation_status: 'PENDING' | 'APPROVED' | 'DENIED';
  gate_entry_status: 'EXPECTED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'DENIED';
  check_in_time?: string;
  check_out_time?: string;
  verified_by_guard_id?: string;
}

/** Section 16: Notification Event Record */
export interface ServiceNotificationEvent {
  event_id: string;
  event_type:
    | 'BOOKING_CREATED'
    | 'SLOT_HELD'
    | 'BOOKING_CONFIRMED'
    | 'PAYMENT_SUCCESS'
    | 'PAYMENT_FAILED'
    | 'PROVIDER_ASSIGNED'
    | 'PROVIDER_ACCEPTED'
    | 'PROVIDER_REJECTED'
    | 'PROVIDER_ON_THE_WAY'
    | 'PROVIDER_ARRIVED'
    | 'QUOTE_SUBMITTED'
    | 'QUOTE_APPROVED'
    | 'QUOTE_REJECTED'
    | 'RESCHEDULE_CONFIRMED'
    | 'BOOKING_CANCELLED'
    | 'WORK_STARTED'
    | 'WORK_COMPLETED'
    | 'REFUND_COMPLETED'
    | 'REVIEW_REMINDER'
    | 'COMPLAINT_UPDATE';
  recipient_id: string;
  recipient_role: ServiceActorRole;
  booking_id: string;
  title: string;
  message: string;
  delivery_channel: 'IN_APP' | 'PUSH' | 'SMS';
  delivery_status: 'DELIVERED' | 'PENDING';
  created_at: string;
  delivered_at?: string;
  read_at?: string;
}

/** Section 5: Booking Request Entity */
export interface ServiceBookingEntity {
  booking_id: string;
  booking_reference: string;
  idempotency_key: string;
  resident_id: string;
  resident_name: string;
  resident_phone: string;
  society_id: string;
  society_name: string;
  flat_id: string;
  flat_number: string;
  service_address: string;
  alternate_contact_name?: string;
  alternate_contact_phone?: string;
  access_instructions?: string;
  service_id: string;
  service_name: string;
  category_id: string;
  subcategory_id: string;
  pricing_type: PricingType;
  issue_type?: string;
  issue_description?: string;
  issue_photos?: string[];
  preferred_date: string;
  preferred_slot_id: string;
  preferred_slot_label: string;
  confirmed_slot_id?: string;
  confirmed_slot_label?: string;
  resident_notes?: string;
  booking_status: BookingStatus;
  provider_id?: string;
  quote_id?: string;
  payment_id?: string;
  payment_status: PaymentStatus;
  coupon_code?: string;
  base_amount: number;
  discount_amount: number;
  tax_amount: number;
  inspection_fee: number;
  additional_amount: number;
  payable_amount: number;
  completion_photos?: string[];
  completion_summary?: string;
  status_history: BookingStatusAuditEntry[];
  created_at: string;
  updated_at: string;
}

/** Section 22: Role Permission Actions */
export type ServicePermissionAction =
  | 'BROWSE_ACTIVE_SERVICES'
  | 'CREATE_BOOKING'
  | 'VIEW_OWN_BOOKING'
  | 'VIEW_ALL_BOOKINGS'
  | 'CHANGE_CATALOGUE'
  | 'ACCEPT_ASSIGNED_JOB'
  | 'SUBMIT_QUOTATION'
  | 'APPROVE_QUOTATION'
  | 'UPDATE_JOB_PROGRESS'
  | 'VIEW_PAYMENT_DETAILS'
  | 'VERIFY_GATE_ENTRY'
  | 'SUBMIT_REVIEW'
  | 'RESOLVE_COMPLAINT';

export interface PricingCalculationResult {
  base_amount: number;
  inspection_fee: number;
  discount_amount: number;
  tax_amount: number;
  payable_amount: number;
  coupon_valid: boolean;
  coupon_message?: string;
  applied_coupon?: OfferCouponRecord;
}
