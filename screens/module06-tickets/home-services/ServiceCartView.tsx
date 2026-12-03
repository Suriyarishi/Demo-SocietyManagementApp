import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2, X } from 'lucide-react';
import { Button, Textarea } from '../../../components/UIComponents';
import { CartBasket3D } from './HomeServices3DIcons';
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
    <div className="w-full min-h-full flex flex-col justify-between pb-24 text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4">
        {/* Header Bar */}
        <div className="px-4 py-2.5 glass-dock sticky top-0 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale"
              aria-label="Back to Services"
            >
              <ArrowLeft size={17} strokeWidth={2.4} />
            </button>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                My Cart
              </h2>
              <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 block">
                {items.length} {items.length === 1 ? 'service item' : 'service items'} queued
              </span>
            </div>
          </div>

          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/40 flex items-center justify-center">
            <CartBasket3D size={20} />
          </div>
        </div>

        {/* Cart Items Stream */}
        <div className="px-4 flex flex-col gap-3">
          {items.length > 0 ? (
            items.map((item) => {
              const Icon3D = item.Icon3D || getServiceCategoryIcon3D(item.category);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-3xl glass-card flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0">
                        <Icon3D size={28} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                          {item.title}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block mt-0.5">
                          {item.quantity} {item.quantity === 1 ? 'service' : 'services'} • {item.subtitle}
                        </span>
                        <span className="text-sm font-extrabold font-mono text-slate-900 dark:text-white block mt-1">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-crimson-50 dark:bg-obsidian-850 dark:hover:bg-crimson-950/40 text-slate-500 hover:text-crimson-600 flex items-center justify-center transition-colors shrink-0 press-scale"
                      title="Remove from Cart"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {/* Bullet Details */}
                  <ul className="space-y-1 pl-3 text-xs text-slate-600 dark:text-slate-300 list-disc">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                    {item.customNote && (
                      <li className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        Note: {item.customNote}
                      </li>
                    )}
                  </ul>

                  {/* Dual Action Row: Customise + Checkout */}
                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/60 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => openCustomiseModal(item)}
                      className="h-10 rounded-xl bg-[#E8FBF0] hover:bg-[#d5f7e3] dark:bg-[#0A2E18] dark:hover:bg-[#0d3b1f] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] font-bold text-xs transition-colors press-scale"
                    >
                      Customise
                    </button>

                    <button
                      type="button"
                      onClick={() => onCheckoutItemOrCart([item])}
                      className="h-10 rounded-xl bg-[#04BB49] hover:bg-[#03963B] text-white font-bold text-xs shadow-sm transition-colors press-scale"
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 rounded-3xl glass-card text-center flex flex-col items-center gap-3">
              <CartBasket3D size={42} />
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Your Service Cart is Empty
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Add instant 15-min experts or home cleaning packages to checkout.
                </p>
              </div>
              <Button size="sm" fullWidth={false} onClick={onBack}>
                Browse Home Services
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout All Bar when Multiple Services */}
      {items.length > 1 && (
        <div className="sticky bottom-3 left-0 right-0 px-4 z-30 pt-3">
          <Button size="lg" onClick={() => onCheckoutItemOrCart(items)}>
            Checkout All ({items.length}) • ₹{totalAmount.toLocaleString('en-IN')}
          </Button>
        </div>
      )}

      {/* Customise Service Modal */}
      {customisingItem && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setCustomisingItem(null)}
        >
          <form
            onSubmit={saveCustomNote}
            className="w-full max-w-[340px] p-5 rounded-3xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-800 shadow-2xl flex flex-col gap-3.5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Customise {customisingItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setCustomisingItem(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-500 flex items-center justify-center"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-obsidian-850 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-200">Service Units</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onUpdateQty(customisingItem.id, -1)}
                  className="w-7 h-7 rounded-lg bg-white dark:bg-obsidian-800 border border-slate-200 dark:border-obsidian-700 flex items-center justify-center"
                >
                  <Minus size={12} />
                </button>
                <span className="font-mono font-bold">
                  {items.find((i) => i.id === customisingItem.id)?.quantity ?? 1}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(customisingItem.id, 1)}
                  className="w-7 h-7 rounded-lg bg-white dark:bg-obsidian-800 border border-slate-200 dark:border-obsidian-700 flex items-center justify-center"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>

            <Textarea
              label="Custom Scope or Technician Note"
              rows={3}
              value={customNoteDraft}
              onChange={(e) => setCustomNoteDraft(e.target.value)}
              placeholder="e.g. Bring brass washer / focus on kitchen hob..."
            />

            <Button type="submit" size="md">
              Save Customisation
            </Button>
          </form>
        </div>
      )}
    </div>
  );
};
