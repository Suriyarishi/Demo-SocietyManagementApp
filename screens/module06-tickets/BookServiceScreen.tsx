import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Home,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { Button, Input } from '../../components/UIComponents';
import { PromoTicket3D } from './home-services/HomeServices3DIcons';
import { getServiceCategoryIcon3D, type CartServiceItem } from './home-services/homeServicesData';
import { ServiceImageThumb, resolveServiceImageUrl } from './home-services/ServiceImageThumb';
import { ServicePaymentPage, type ServicePaymentResult } from './home-services/ServicePaymentPage';
import { useOptionalHomeServices } from './home-services/HomeServicesContext';
import type { ExpressServiceItem } from './ExpressServicesScreen';

interface BookServiceScreenProps {
  service: ExpressServiceItem;
  checkoutItems?: CartServiceItem[];
  initialPromoCode?: string;
  unitLabel?: string;
  onBack: () => void;
  onBookingConfirmed: (bookingData: any) => void;
}

const PROMO_RULES: Record<string, { label: string; calcDiscount: (subtotal: number) => number }> = {
  NEWCLEAN10: {
    label: '10% Off First Booking',
    calcDiscount: (subtotal) => Math.round(subtotal * 0.1),
  },
  NEWCLEAN200: {
    label: 'Flat ₹200 Off (Min ₹500)',
    calcDiscount: (subtotal) => (subtotal >= 500 ? 200 : Math.min(48, subtotal)),
  },
  SOCIETY15: {
    label: '15% VIP Resident Pass',
    calcDiscount: (subtotal) => Math.round(subtotal * 0.15),
  },
};

export const BookServiceScreen: React.FC<BookServiceScreenProps> = ({
  service,
  checkoutItems,
  initialPromoCode = '',
  unitLabel = 'Tower 2 - Flat 1204',
  onBack,
  onBookingConfirmed,
}) => {
  const ctx = useOptionalHomeServices();
  const [step, setStep] = useState<'schedule' | 'payment'>('schedule');
  const [selectedDate, setSelectedDate] = useState<'today' | 'tomorrow' | 'day_after'>('today');
  const [selectedSlot, setSelectedSlot] = useState<string>('03:00 PM – 05:00 PM');
  const [instructions, setInstructions] = useState<string>('Please ring door bell twice, toddler sleeping.');
  const [promoCode, setPromoCode] = useState<string>(initialPromoCode);

  // Stable booking reference & idempotency key per checkout session (Section 5)
  const [sessionBookingRef] = useState<string>(() => `SRV-${Math.floor(1000 + Math.random() * 9000)}`);
  const [idempotencyKey] = useState<string>(() => `idem_${Date.now()}`);

  const timeSlots = [
    '10:00 AM – 12:00 PM',
    '12:00 PM – 02:00 PM',
    '03:00 PM – 05:00 PM',
    '06:00 PM – 08:00 PM',
  ];

  const hasCartList = checkoutItems && checkoutItems.length > 0;
  const subtotal = hasCartList
    ? checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : service.price;

  const normalizedPromo = promoCode.trim().toUpperCase();
  const activePromoRule = PROMO_RULES[normalizedPromo];
  const discountAmount = activePromoRule ? activePromoRule.calcDiscount(subtotal) : 0;
  const finalPayable = Math.max(0, subtotal - discountAmount);

  const ServiceIcon3D = getServiceCategoryIcon3D(service.category);

  const displayTitle = useMemo(
    () =>
      hasCartList && checkoutItems.length > 1
        ? `${checkoutItems[0].title} + ${checkoutItems.length - 1} more`
        : hasCartList
        ? checkoutItems[0].title
        : service.title,
    [hasCartList, checkoutItems, service.title]
  );

  const displayDate =
    selectedDate === 'today' ? 'Today' : selectedDate === 'tomorrow' ? 'Tomorrow' : 'Day After';

  const bookingImageUrl =
    (hasCartList ? checkoutItems[0]?.imageUrl : service.imageUrl) ||
    resolveServiceImageUrl(`${service.category} ${displayTitle}`);

  const handlePaymentComplete = (paymentRes: ServicePaymentResult) => {
    const nowIso = new Date().toISOString();
    if (ctx) {
      ctx.upsertBookingEntity({
        booking_id: `bk_${sessionBookingRef.toLowerCase()}`,
        booking_reference: sessionBookingRef,
        idempotency_key: idempotencyKey,
        resident_id: ctx.residentProfile.resident_id,
        resident_name: ctx.residentProfile.resident_name,
        resident_phone: ctx.residentProfile.resident_phone,
        society_id: ctx.activeSocietyId,
        society_name: ctx.residentProfile.society_name,
        flat_id: ctx.residentProfile.flat_id,
        flat_number: unitLabel,
        service_address: ctx.residentProfile.service_address,
        access_instructions: instructions,
        service_id: service.id,
        service_name: displayTitle,
        category_id: service.category,
        subcategory_id: 'sub_express',
        pricing_type: 'FIXED',
        preferred_date: displayDate,
        preferred_slot_id: `slot_${selectedDate}`,
        preferred_slot_label: selectedSlot,
        booking_status: 'CONFIRMED',
        payment_id: paymentRes.paymentId,
        payment_status: paymentRes.paymentStatus,
        coupon_code: activePromoRule ? normalizedPromo : undefined,
        base_amount: subtotal,
        discount_amount: discountAmount,
        tax_amount: 0,
        inspection_fee: 0,
        additional_amount: 0,
        payable_amount: finalPayable,
        status_history: [
          {
            audit_id: `aud_${Date.now()}`,
            booking_id: `bk_${sessionBookingRef.toLowerCase()}`,
            actor_id: ctx.residentProfile.resident_id,
            actor_role: 'RESIDENT',
            previous_status: null,
            new_status: 'CONFIRMED',
            reason: `Confirmed via ${paymentRes.paymentMethodLabel}`,
            timestamp: nowIso,
          },
        ],
        created_at: nowIso,
        updated_at: nowIso,
      });
    }

    onBookingConfirmed({
      service,
      checkoutItems,
      title: displayTitle,
      date: displayDate,
      slot: selectedSlot,
      instructions,
      promoApplied: activePromoRule ? normalizedPromo : undefined,
      amount: finalPayable,
      itemsCount: hasCartList ? checkoutItems.length : 1,
      imageUrl: bookingImageUrl,
      bookingId: sessionBookingRef,
      paymentId: paymentRes.paymentId,
      paymentMethod: paymentRes.paymentMethod,
      paymentStatus: paymentRes.paymentStatus,
      gatewayReference: paymentRes.gatewayReference,
    });
  };

  if (step === 'payment') {
    return (
      <ServicePaymentPage
        bookingReference={sessionBookingRef}
        idempotencyKey={idempotencyKey}
        serviceTitle={displayTitle}
        unitLabel={unitLabel}
        dateStr={displayDate}
        slotStr={selectedSlot}
        subtotal={subtotal}
        discountAmount={discountAmount}
        promoCode={activePromoRule ? normalizedPromo : undefined}
        finalPayable={finalPayable}
        onBack={() => setStep('schedule')}
        onPaymentComplete={handlePaymentComplete}
        onAbortAndReleaseSlot={onBack}
      />
    );
  }

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4 pb-6">
        {/* Clean Header */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.3} />
          </button>
          <span className="text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight">
            Schedule &amp; Summary
          </span>
          <div className="w-10" />
        </header>

        <div className="px-4 flex flex-col gap-4">
          {/* 1. Selected Service & Verified Flat Card */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <ServiceImageThumb
                  src={bookingImageUrl}
                  hint={`${service.category} ${displayTitle}`}
                  alt={displayTitle}
                  className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                  fallback={<ServiceIcon3D size={25} />}
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold text-[#038334] dark:text-[#0ECD5A] uppercase tracking-wider block">
                    {service.category} service
                  </span>
                  <h3 className="text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug mt-0.5">
                    {displayTitle}
                  </h3>
                </div>
              </div>
              <span className="text-base font-mono font-extrabold text-slate-900 dark:text-white shrink-0">
                ₹{finalPayable.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="pt-2.5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold">
                <Home size={13} className="text-[#04BB49]" />
                {unitLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#038334] dark:text-[#0ECD5A]">
                <ShieldCheck size={12} />
                Verified Unit
              </span>
            </div>
          </div>

          {/* 2. Date Selection */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">
              Select Date
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'today', label: 'Today', sub: 'Fastest ETA' },
                { id: 'tomorrow', label: 'Tomorrow', sub: 'Next Day' },
                { id: 'day_after', label: 'Day After', sub: 'Flexible' },
              ].map((d) => {
                const active = selectedDate === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDate(d.id as any)}
                    className={`p-3 rounded-2xl border text-center transition-all press-scale relative ${
                      active
                        ? 'border-[#04BB49] bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/70 text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span className="text-xs font-extrabold block">{d.label}</span>
                    <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block mt-0.5">
                      {d.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Preferred Time Slot */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">
              Available Time Slots
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {timeSlots.map((slot) => {
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`min-h-[48px] px-3 py-2.5 rounded-2xl border text-center text-[11.5px] font-mono transition-all press-scale flex items-center justify-center gap-1.5 ${
                      isSelected
                        ? 'border-[#04BB49] bg-[#E8FBF0]/80 dark:bg-[#0A2E18]/70 text-[#038334] dark:text-[#0ECD5A] font-extrabold'
                        : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 font-semibold'
                    }`}
                  >
                    {isSelected && <Check size={13} strokeWidth={2.8} className="shrink-0" />}
                    <span className="whitespace-nowrap">{slot}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Promo Code Chips */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <PromoTicket3D size={16} />
                <span>Offers &amp; Coupons</span>
              </span>
              {activePromoRule && (
                <span className="text-[11px] font-bold text-[#038334] dark:text-[#0ECD5A]">
                  -₹{discountAmount} Applied
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {Object.entries(PROMO_RULES).map(([code, rule]) => {
                const active = normalizedPromo === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setPromoCode(active ? '' : code)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold border flex items-center gap-1.5 transition-all press-scale ${
                      active
                        ? 'border-[#04BB49] bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A]'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                    title={rule.label}
                  >
                    <Tag size={11} />
                    <span>{code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Entry Instructions */}
          <Input
            label="Access / Entry Instructions"
            placeholder="e.g. Ring bell twice, toddler sleeping"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />

          {/* 6. Transparent Bill Breakdown */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 flex flex-col gap-2.5 text-xs">
            <span className="font-extrabold text-slate-900 dark:text-white text-[12px]">
              Payment Summary
            </span>

            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Services Subtotal</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                ₹{subtotal.toLocaleString('en-IN')}.00
              </span>
            </div>

            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-[#038334] dark:text-[#0ECD5A]">
                <span>Coupon Discount ({normalizedPromo})</span>
                <span className="font-mono font-bold">-₹{discountAmount}.00</span>
              </div>
            )}

            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>Society Convenience Fee</span>
              <span className="font-bold text-[#038334] dark:text-[#0ECD5A]">Free</span>
            </div>

            <div className="pt-2.5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between font-extrabold text-slate-900 dark:text-white">
              <span>Total Payable</span>
              <span className="text-base font-mono">₹{finalPayable.toLocaleString('en-IN')}.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Sticky Proceed to Payment Footer */}
      <div className="sticky bottom-0 left-0 right-0 z-30 px-4 py-3 glass-dock border-t border-slate-200/80 dark:border-white/10">
        <Button
          onClick={() => setStep('payment')}
          icon={CheckCircle2}
          iconPosition="left"
          size="lg"
        >
          Proceed to Pay • ₹{finalPayable.toLocaleString('en-IN')}
        </Button>
      </div>
    </div>
  );
};
