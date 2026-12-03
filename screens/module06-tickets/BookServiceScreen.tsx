import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Tag } from 'lucide-react';
import { Button, Input } from '../../components/UIComponents';
import { PromoTicket3D } from './home-services/HomeServices3DIcons';
import { getServiceCategoryIcon3D, type CartServiceItem } from './home-services/homeServicesData';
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
    label: '10% First Booking Discount',
    calcDiscount: (subtotal) => Math.round(subtotal * 0.1),
  },
  NEWCLEAN200: {
    label: 'Flat ₹200 Off Deep Cleaning',
    calcDiscount: (subtotal) => (subtotal >= 500 ? 200 : Math.min(48, subtotal)),
  },
  SOCIETY15: {
    label: '15% Resident VIP Pass',
    calcDiscount: (subtotal) => Math.round(subtotal * 0.15),
  },
};

export const BookServiceScreen: React.FC<BookServiceScreenProps> = ({
  service,
  checkoutItems,
  initialPromoCode = '',
  unitLabel = 'Flat 1204 • Tower 2',
  onBack,
  onBookingConfirmed,
}) => {
  const [selectedDate, setSelectedDate] = useState<'today' | 'tomorrow' | 'day_after'>('today');
  const [selectedSlot, setSelectedSlot] = useState<string>('03:00 PM – 05:00 PM');
  const [instructions, setInstructions] = useState<string>('Please ring door bell twice, toddler sleeping.');
  const [promoCode, setPromoCode] = useState<string>(initialPromoCode);
  const [isBooking, setIsBooking] = useState<boolean>(false);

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

  const handleConfirm = () => {
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      onBookingConfirmed({
        service,
        checkoutItems,
        title: hasCartList
          ? checkoutItems.length > 1
            ? `${checkoutItems[0].title} + ${checkoutItems.length - 1} more`
            : checkoutItems[0].title
          : service.title,
        date:
          selectedDate === 'today'
            ? 'Today'
            : selectedDate === 'tomorrow'
            ? 'Tomorrow'
            : 'Day After',
        slot: selectedSlot,
        instructions,
        promoApplied: activePromoRule ? normalizedPromo : undefined,
        amount: finalPayable,
        itemsCount: hasCartList ? checkoutItems.length : 1,
        bookingId: `SRV-${Math.floor(1000 + Math.random() * 9000)}`,
      });
    }, 600);
  };

  return (
    <div className="w-full min-h-full flex flex-col justify-between p-4 pb-6 text-left animate-in fade-in duration-300">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale"
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={2.4} />
          </button>
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            Checkout &amp; Dispatch
          </span>
          <div className="w-10" />
        </div>

        {/* Selected Service / Cart Summary Card */}
        <div className="p-4 rounded-3xl glass-card-elevated flex items-start justify-between gap-3 shadow-ambient">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0">
              <ServiceIcon3D size={26} />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-cobalt-600 dark:text-cobalt-400 uppercase tracking-widest block">
                {service.category.toUpperCase()} EXPRESS
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight mt-0.5">
                {hasCartList && checkoutItems.length > 1
                  ? `${checkoutItems[0].title} + ${checkoutItems.length - 1} more`
                  : hasCartList
                  ? checkoutItems[0].title
                  : service.title}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{unitLabel}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-lg font-mono font-extrabold text-slate-900 dark:text-white block">
              ₹{finalPayable.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              ✓ Fixed Rate
            </span>
          </div>
        </div>

        {/* Promo Code Selector */}
        <div className="p-3.5 rounded-2xl glass-card flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <PromoTicket3D size={16} />
              <span>Apply Promo Code</span>
            </span>
            {activePromoRule && (
              <span className="text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
                -{`₹${discountAmount}`} Applied
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {Object.keys(PROMO_RULES).map((code) => {
              const active = normalizedPromo === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPromoCode(active ? '' : code)}
                  className={`px-2.5 py-1 rounded-xl text-[10.5px] font-mono font-bold border flex items-center gap-1 press-scale ${
                    active
                      ? 'border-[#04BB49] bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A]'
                      : 'glass-pill text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Tag size={10} />
                  <span>{code}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date Selector Pills */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider uppercase">
            Select Service Date
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'today', label: 'Today', sub: 'Fastest ETA' },
              { id: 'tomorrow', label: 'Tomorrow', sub: 'Next Day' },
              { id: 'day_after', label: 'Day After', sub: 'Flexible' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDate(d.id as any)}
                className={`p-3 rounded-2xl border text-center transition-all press-scale ${
                  selectedDate === d.id
                    ? 'border-cobalt-600 bg-cobalt-50/50 dark:bg-cobalt-950/40 text-slate-900 dark:text-white ring-1 ring-cobalt-500/30'
                    : 'glass-card text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className="text-xs font-bold block">{d.label}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  {d.sub}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Time Slot Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider uppercase">
            Preferred Time Slot
          </label>
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => {
              const isSelected = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3 rounded-2xl border text-center text-xs font-mono transition-all press-scale ${
                    isSelected
                      ? 'border-cobalt-600 bg-cobalt-50/50 dark:bg-cobalt-950/40 text-cobalt-600 dark:text-cobalt-400 font-bold ring-1 ring-cobalt-500/30'
                      : 'glass-card text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Special Instructions */}
        <Input
          label="Technician Entry Instructions"
          placeholder="e.g. Ring bell twice, toddler sleeping"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />

        {/* Transparent Bill Card */}
        <div className="p-4 rounded-3xl glass-card flex flex-col gap-2 text-xs">
          <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
            Billing Summary
          </span>

          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span>Services Subtotal:</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
              ₹{subtotal.toLocaleString('en-IN')}.00
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
              <span>Promo ({normalizedPromo}):</span>
              <span className="font-mono font-bold">-₹{discountAmount}.00</span>
            </div>
          )}

          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span>Society Platform Fee:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">₹0.00 (Free)</span>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-between font-bold text-slate-900 dark:text-white">
            <span>Total Payable:</span>
            <span className="text-base font-mono">₹{finalPayable.toLocaleString('en-IN')}.00</span>
          </div>
        </div>
      </div>

      {/* Bottom Confirm Action */}
      <div className="pt-5">
        <Button
          onClick={handleConfirm}
          isLoading={isBooking}
          icon={CheckCircle2}
          iconPosition="left"
          size="lg"
        >
          Confirm Booking • ₹{finalPayable.toLocaleString('en-IN')}
        </Button>
      </div>
    </div>
  );
};
