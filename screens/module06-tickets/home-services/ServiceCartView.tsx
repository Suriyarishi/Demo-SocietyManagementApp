import React, { useState } from 'react';
import { ArrowLeft, Check, MessageSquarePlus, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { Button, Textarea } from '../../../components/UIComponents';
import { CartBasket3D } from './HomeServices3DIcons';
import { PhoneBottomSheet } from './PhoneBottomSheet';
import { ServiceImageThumb } from './ServiceImageThumb';
import { getServiceCategoryIcon3D, type CartServiceItem } from './homeServicesData';

interface ServiceCartViewProps {
  items: CartServiceItem[];
  onBack: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onUpdateCustomNote: (id: string, note: string) => void;
  onCheckoutItemOrCart: (checkoutItems: CartServiceItem[]) => void;
}

export const ServiceCartView: React.FC<ServiceCartViewProps> = ({
  items,
  onBack,
  onRemoveItem,
  onUpdateQty,
  onUpdateCustomNote,
  onCheckoutItemOrCart,
}) => {
  const [customisingItem, setCustomisingItem] = useState<CartServiceItem | null>(null);
  const [customNoteDraft, setCustomNoteDraft] = useState<string>('');

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const openCustomiseModal = (item: CartServiceItem) => {
    setCustomisingItem(item);
    setCustomNoteDraft(item.customNote || '');
  };

  const saveCustomNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customisingItem) return;
    onUpdateCustomNote(customisingItem.id, customNoteDraft.trim());
    setCustomisingItem(null);
  };

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4 pb-8">
        {/* Clean Minimal Sticky Header */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
              aria-label="Back to Services"
            >
              <ArrowLeft size={18} strokeWidth={2.3} />
            </button>
            <div>
              <h2 className="text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                My Cart
              </h2>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                {totalCount} {totalCount === 1 ? 'service' : 'services'} queued
              </span>
            </div>
          </div>

          <div className="w-9 h-9 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/25 flex items-center justify-center">
            <CartBasket3D size={19} />
          </div>
        </header>

        {/* Cart Items Stack (Single Clean Stepper & Note Action — Zero Duplicate Checkouts) */}
        <div className="px-4 flex flex-col gap-3">
          {items.length > 0 ? (
            <>
              {items.map((item) => {
                // Upgrade icon resolution dynamically so saved seed/cleaning items use crisp HomeCleanBucket3D
                const Icon3D =
                  item.category === 'cleaning'
                    ? getServiceCategoryIcon3D('cleaning')
                    : item.Icon3D || getServiceCategoryIcon3D(item.category);
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <ServiceImageThumb
                          src={item.imageUrl}
                          hint={`${item.category} ${item.title}`}
                          alt={item.title}
                          className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                          fallback={<Icon3D size={26} />}
                        />
                        <div className="min-w-0">
                          <h3 className="text-[14px] font-extrabold text-slate-900 dark:text-white leading-snug">
                            {item.title}
                          </h3>
                          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block mt-0.5">
                            {item.subtitle}
                          </span>
                          <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white block mt-1">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-rose-50 dark:bg-white/5 dark:hover:bg-rose-950/40 text-slate-400 hover:text-crimson-600 flex items-center justify-center transition-colors shrink-0 press-scale"
                        title="Remove item"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Scope Bullets */}
                    <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-white/5">
                      {item.bullets.slice(0, 2).map((b) => (
                        <div key={b} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <Check size={13} className="text-[#04BB49] shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span>{b}</span>
                        </div>
                      ))}
                      {item.customNote && (
                        <div className="mt-1 px-2.5 py-1.5 rounded-xl bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50 text-[#038334] dark:text-[#0ECD5A] text-[11px] font-semibold">
                          Note: {item.customNote}
                        </div>
                      )}
                    </div>

                    {/* Inline Controls: Customise Note on Left, Qty Stepper on Right */}
                    <div className="pt-1 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openCustomiseModal(item)}
                        className="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 press-scale"
                      >
                        <MessageSquarePlus size={13} />
                        <span>{item.customNote ? 'Edit Note' : 'Add Note'}</span>
                      </button>

                      <div className="h-9 px-1.5 rounded-xl bg-[#04BB49] text-white font-bold text-xs flex items-center gap-2.5 shadow-xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                          aria-label={`Decrease quantity for ${item.title}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-mono min-w-[14px] text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center"
                          aria-label={`Increase quantity for ${item.title}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Clean Pre-Checkout Assurance Summary */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <ShieldCheck size={16} className="text-[#04BB49] shrink-0" />
                  <span className="font-semibold">Apply coupons &amp; pick your flat slot next</span>
                </div>
                <span className="font-mono font-extrabold text-slate-900 dark:text-white shrink-0">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </>
          ) : (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-center flex flex-col items-center gap-3 mt-4">
              <div className="w-16 h-16 rounded-2xl bg-[#E8FBF0] dark:bg-[#0A2E18] flex items-center justify-center">
                <CartBasket3D size={34} />
              </div>
              <div>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white block">
                  Your service cart is empty
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                  Explore home cleaning, repairs, or 15-min doorstep experts.
                </span>
              </div>
              <Button size="md" onClick={onBack} className="mt-1">
                Browse Home Services
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Single Grounded Primary Bottom Checkout Dock */}
      {items.length > 0 && (
        <div className="sticky bottom-0 left-0 right-0 z-30 px-4 py-3 glass-dock border-t border-slate-200/80 dark:border-white/10">
          <Button size="lg" onClick={() => onCheckoutItemOrCart(items)}>
            Select Date &amp; Slot • ₹{totalAmount.toLocaleString('en-IN')}
          </Button>
        </div>
      )}

      {/* Customise / Technician Note Bottom Sheet */}
      {customisingItem && (
        <PhoneBottomSheet onClose={() => setCustomisingItem(null)}>
          <form onSubmit={saveCustomNote} className="flex flex-col gap-3.5 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Service Instructions
              </h3>
              <button
                type="button"
                onClick={() => setCustomisingItem(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 flex items-center justify-center"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 text-xs">
              <span className="font-bold text-slate-900 dark:text-white block">
                {customisingItem.title}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                Units selected: {items.find((i) => i.id === customisingItem.id)?.quantity ?? 1}
              </span>
            </div>

            <Textarea
              label="Custom Scope or Technician Note"
              rows={3}
              value={customNoteDraft}
              onChange={(e) => setCustomNoteDraft(e.target.value)}
              placeholder="e.g. Bring brass washer / focus on kitchen chimney grease..."
            />

            <Button type="submit" size="md">
              Save Note
            </Button>
          </form>
        </PhoneBottomSheet>
      )}
    </div>
  );
};
