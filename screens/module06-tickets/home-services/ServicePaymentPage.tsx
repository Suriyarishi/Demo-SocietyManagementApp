import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Lock,
  QrCode,
  RefreshCw,
  Share2,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Button, Input, Select } from '../../../components/UIComponents';
import {
  BankBuilding3D,
  CashRupee3D,
  CreditCard3D,
  UpiBolt3D,
  WalletPouch3D,
} from './HomeServices3DIcons';
import type { PaymentMethod, PaymentStatus } from './schema';

export interface ServicePaymentResult {
  paymentId: string;
  bookingId: string;
  idempotencyKey: string;
  paymentMethod: PaymentMethod;
  paymentMethodLabel: string;
  paymentStatus: PaymentStatus;
  gatewayReference?: string;
  payableAmount: number;
  paidAt?: string;
}

interface ServicePaymentPageProps {
  bookingReference: string;
  idempotencyKey: string;
  serviceTitle: string;
  unitLabel: string;
  dateStr: string;
  slotStr: string;
  subtotal: number;
  discountAmount: number;
  promoCode?: string;
  finalPayable: number;
  onBack: () => void;
  onPaymentComplete: (result: ServicePaymentResult) => void;
  onAbortAndReleaseSlot: () => void;
}

const UPI_APPS = [
  { id: 'gpay', name: 'GPay', fullName: 'Google Pay UPI', badgeColor: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' },
  { id: 'phonepe', name: 'PhonePe', fullName: 'PhonePe UPI', badgeColor: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' },
  { id: 'paytm', name: 'Paytm', fullName: 'Paytm UPI', badgeColor: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' },
  { id: 'bhim', name: 'BHIM', fullName: 'BHIM UPI', badgeColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
];

const WALLETS = [
  { id: 'amazon_pay', name: 'Amazon Pay Balance', sub: 'Available: ₹2,480.00' },
  { id: 'phonepe_wallet', name: 'PhonePe Wallet', sub: '1-tap instant debit' },
  { id: 'simpl', name: 'Simpl / Lazypay', sub: 'Pay in 15 days • 0% interest' },
];

const BANKS = [
  { id: 'HDFC', name: 'HDFC Bank' },
  { id: 'ICICI', name: 'ICICI Bank' },
  { id: 'SBI', name: 'State Bank of India' },
  { id: 'AXIS', name: 'Axis Bank' },
];

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ServicePaymentPage: React.FC<ServicePaymentPageProps> = ({
  bookingReference,
  idempotencyKey,
  serviceTitle,
  unitLabel,
  dateStr,
  slotStr,
  subtotal,
  discountAmount,
  promoCode,
  finalPayable,
  onBack,
  onPaymentComplete,
  onAbortAndReleaseSlot,
}) => {
  const [activeCategory, setActiveCategory] = useState<PaymentMethod>('UPI');
  const [showBillBreakup, setShowBillBreakup] = useState<boolean>(false);
  const [holdSecondsLeft, setHoldSecondsLeft] = useState<number>(295);

  // Category-specific form state
  const [upiMode, setUpiMode] = useState<'app' | 'vpa'>('app');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('gpay');
  const [upiVpa, setUpiVpa] = useState<string>('');
  const [vpaVerified, setVpaVerified] = useState<boolean>(false);

  const [cardMode, setCardMode] = useState<'saved' | 'new'>('saved');
  const [savedCardCvv, setSavedCardCvv] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [cardHolder, setCardHolder] = useState<string>('');

  const [selectedWallet, setSelectedWallet] = useState<string>('amazon_pay');
  const [selectedBank, setSelectedBank] = useState<string>('HDFC');

  // Outcome & validation state
  const [simulateOutcome, setSimulateOutcome] = useState<'success' | 'fail'>('success');
  const [validationError, setValidationError] = useState<string>('');
  const [gatewayState, setGatewayState] = useState<'select' | 'processing' | 'failed' | 'receipt'>('select');
  const [receiptResult, setReceiptResult] = useState<ServicePaymentResult | null>(null);
  const [toastMsg, setToastMsg] = useState<string>('');

  useEffect(() => {
    if (gatewayState !== 'select' && gatewayState !== 'failed') return;
    const timer = setInterval(() => {
      setHoldSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [gatewayState]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2400);
  };

  const formatCardNumberInput = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiryInput = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const getSelectedMethodDisplayLabel = (): string => {
    switch (activeCategory) {
      case 'UPI':
        return upiMode === 'vpa'
          ? `UPI ID (${upiVpa.trim()})`
          : UPI_APPS.find((u) => u.id === selectedUpiApp)?.fullName ?? 'UPI App';
      case 'CARD':
        return cardMode === 'saved'
          ? 'HDFC Visa •••• 4821'
          : `Card •••• ${cardNumber.replace(/\s/g, '').slice(-4) || '0000'}`;
      case 'WALLET':
        return WALLETS.find((w) => w.id === selectedWallet)?.name ?? 'Digital Wallet';
      case 'NETBANKING':
        return `${selectedBank} Netbanking`;
      case 'CASH':
      default:
        return 'Pay After Service (Cash / QR)';
    }
  };

  const validateSelectedRail = (): string | null => {
    if (activeCategory === 'UPI' && upiMode === 'vpa') {
      if (!upiVpa.trim() || !upiVpa.includes('@')) {
        return 'Enter a valid UPI ID (e.g. suriya@okicici) or choose a UPI app above.';
      }
    }
    if (activeCategory === 'CARD') {
      if (cardMode === 'saved') {
        if (!/^\d{3,4}$/.test(savedCardCvv.trim())) {
          return 'Enter your 3-digit CVV to authorise HDFC Visa •••• 4821.';
        }
      } else {
        const digits = cardNumber.replace(/\s/g, '');
        if (digits.length < 16) return 'Enter a valid 16-digit card number.';
        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) return 'Enter card expiry in MM/YY format.';
        if (!/^\d{3,4}$/.test(cardCvv)) return 'Enter a valid 3 or 4-digit CVV.';
        if (!cardHolder.trim()) return 'Enter the cardholder name printed on the card.';
      }
    }
    return null;
  };

  const handlePayNow = () => {
    const err = validateSelectedRail();
    if (err) {
      setValidationError(err);
      return;
    }
    setValidationError('');
    setGatewayState('processing');

    setTimeout(() => {
      // Cash never fails payment gateway handshake since resident pays technician on completion
      const shouldFail = activeCategory !== 'CASH' && simulateOutcome === 'fail';
      if (shouldFail) {
        setGatewayState('failed');
        return;
      }

      const txnNum = `PAY-${Date.now().toString().slice(-6)}`;
      const result: ServicePaymentResult = {
        paymentId: txnNum,
        bookingId: bookingReference,
        idempotencyKey,
        paymentMethod: activeCategory,
        paymentMethodLabel: getSelectedMethodDisplayLabel(),
        paymentStatus: activeCategory === 'CASH' ? 'PENDING' : 'SUCCESS',
        gatewayReference:
          activeCategory === 'CASH'
            ? undefined
            : `${activeCategory}-${Math.floor(10000000 + Math.random() * 89999999)}`,
        payableAmount: finalPayable,
        paidAt: activeCategory === 'CASH' ? undefined : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setReceiptResult(result);
      setGatewayState('receipt');
    }, 950);
  };

  // 1. Official Receipt & Confirmed State (Section 9)
  if (gatewayState === 'receipt' && receiptResult) {
    const isCash = receiptResult.paymentMethod === 'CASH';
    return (
      <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] p-4 pb-6 text-left animate-in fade-in duration-300 relative">
        {toastMsg && (
          <div className="absolute top-3 left-3 right-3 z-50 p-3 rounded-2xl bg-slate-900/95 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
            <CheckCircle2 size={14} className="text-[#0ECD5A] shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col items-center text-center pt-2">
            <div className="w-16 h-16 rounded-3xl bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/35 flex items-center justify-center mb-3 shadow-lg shadow-[#04BB49]/15 animate-in zoom-in-95">
              <CalendarCheck size={32} className="text-[#04BB49]" strokeWidth={2.3} />
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] text-[10px] font-extrabold uppercase tracking-wider">
              {isCash ? 'Booking Confirmed • Pay On Completion' : 'Payment Verified & Booking Confirmed'}
            </span>
            <h2 className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
              ₹{receiptResult.payableAmount.toLocaleString('en-IN')}.00
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 max-w-[280px]">
              {serviceTitle} • {dateStr} ({slotStr})
            </p>
          </div>

          {/* Official Digital Transaction Receipt */}
          <div className="rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-sm overflow-hidden text-xs">
            <div className="px-4 py-3 bg-slate-50/90 dark:bg-white/[0.03] border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Booking Reference
                </span>
                <span className="text-sm font-mono font-extrabold text-slate-900 dark:text-white">
                  #{receiptResult.bookingId}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[10px] font-extrabold">
                {receiptResult.paymentStatus}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-white/5">
                <span className="text-slate-500 dark:text-slate-400">Flat Location</span>
                <span className="font-bold text-slate-900 dark:text-white">{unitLabel}</span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-white/5">
                <span className="text-slate-500 dark:text-slate-400">Payment Rail</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {receiptResult.paymentMethodLabel}
                </span>
              </div>

              {receiptResult.gatewayReference && (
                <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Gateway Ref ID</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {receiptResult.gatewayReference}
                  </span>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-white/5 text-[#038334] dark:text-[#0ECD5A]">
                  <span>Coupon ({promoCode})</span>
                  <span className="font-mono font-bold">-₹{discountAmount}.00 Saved</span>
                </div>
              )}

              <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <QrCode size={28} className="text-slate-800 dark:text-slate-200" />
                  <span>Linked to receipt #{receiptResult.paymentId}</span>
                </div>
                <ShieldCheck size={18} className="text-[#04BB49]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => showToast('Tax invoice receipt prepared for download')}
              className="h-10 rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center gap-1.5 press-scale"
            >
              <Download size={14} />
              <span>Save Receipt</span>
            </button>
            <button
              type="button"
              onClick={() => showToast('Booking pass link copied for sharing')}
              className="h-10 rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center gap-1.5 press-scale"
            >
              <Share2 size={14} />
              <span>Share Details</span>
            </button>
          </div>
        </div>

        <div className="pt-5">
          <Button size="lg" onClick={() => onPaymentComplete(receiptResult)}>
            Done &amp; View Services
          </Button>
        </div>
      </div>
    );
  }

  // 2. Payment Failed & Safe Retry State (Section 9 Compliance)
  if (gatewayState === 'failed') {
    return (
      <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] p-5 pb-7 text-left animate-in fade-in duration-200">
        <div
          role="alert"
          className="flex-1 flex flex-col items-center justify-center text-center gap-4"
        >
          <div className="w-16 h-16 rounded-3xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/40 flex items-center justify-center text-crimson-600 dark:text-rose-400">
            <XCircle size={36} strokeWidth={2.2} />
          </div>

          <div>
            <span className="px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-crimson-600 dark:text-rose-300 text-[10px] font-extrabold uppercase tracking-wider">
              Payment Not Completed
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
              {getSelectedMethodDisplayLabel()} Timed Out
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[280px] mx-auto leading-relaxed">
              No amount was debited. Your slot ({slotStr}) remains held for{' '}
              <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                {formatCountdown(holdSecondsLeft)}
              </span>{' '}
              so retrying won&apos;t create duplicate bookings.
            </p>
          </div>

          <div className="w-full flex flex-col gap-2.5 pt-2">
            <Button
              size="lg"
              icon={RefreshCw}
              onClick={() => {
                setSimulateOutcome('success');
                setGatewayState('select');
              }}
            >
              Retry or Choose Another Method
            </Button>
            <Button
              size="md"
              variant="secondary"
              onClick={() => {
                setActiveCategory('CASH');
                setSimulateOutcome('success');
                setGatewayState('select');
              }}
            >
              Switch to Pay After Service (Cash / QR)
            </Button>
            <button
              type="button"
              onClick={onAbortAndReleaseSlot}
              className="py-2 text-xs font-bold text-slate-500 hover:text-crimson-600 dark:text-slate-400"
            >
              Cancel Checkout &amp; Release Held Slot
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Multi-Category Gateway UI
  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4 pb-6">
        {/* Clean Header (Lockdoor-Navbar Top #E0FFE9) */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale shrink-0"
              aria-label="Back to Schedule"
            >
              <ArrowLeft size={18} strokeWidth={2.3} />
            </button>
            <div className="min-w-0">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                Payment Options
              </h2>
              <span className="text-[10.5px] font-mono font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Clock size={10} />
                Slot held • {formatCountdown(holdSecondsLeft)}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[10px] font-extrabold shrink-0">
            <Lock size={11} />
            SSL Secure
          </span>
        </header>

        <div className="px-4 flex flex-col gap-3.5">
          {/* Amount Strip */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Total Payable
                </span>
                <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
                  ₹{finalPayable.toLocaleString('en-IN')}.00
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowBillBreakup((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-[11px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1 press-scale shrink-0"
              >
                <span>Breakup</span>
                {showBillBreakup ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
            </div>

            {showBillBreakup && (
              <div className="pt-2.5 border-t border-slate-100 dark:border-white/10 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>{serviceTitle}</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#038334] dark:text-[#0ECD5A]">
                    <span>Promo ({promoCode})</span>
                    <span className="font-mono font-bold">-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Platform &amp; Gateway Fee</span>
                  <span className="font-bold text-[#038334] dark:text-[#0ECD5A]">₹0 (Free)</span>
                </div>
              </div>
            )}
          </div>

          {/* Inline Accessible Validation Alert (ui-ux-pro-max) */}
          {validationError && (
            <div
              role="alert"
              className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 flex items-start gap-2 text-xs text-crimson-600 dark:text-rose-300 font-semibold"
            >
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          {/* CATEGORY 1: UPI */}
          <div
            className={`rounded-2xl border transition-all overflow-hidden ${
              activeCategory === 'UPI'
                ? 'bg-white dark:bg-[#0B0F19] border-[#04BB49] shadow-sm'
                : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('UPI');
                setValidationError('');
              }}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#E8FBF0]/80 dark:bg-[#0A2E18] flex items-center justify-center shrink-0">
                  <UpiBolt3D size={25} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                      UPI
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] text-[#038334] dark:text-[#0ECD5A] text-[9.5px] font-extrabold">
                      Recommended • 0% Fee
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                    GPay, PhonePe, Paytm, BHIM or any @upi ID
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  activeCategory === 'UPI' ? 'border-[#04BB49] bg-[#04BB49]' : 'border-slate-300 dark:border-white/20'
                }`}
              >
                {activeCategory === 'UPI' && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>

            {activeCategory === 'UPI' && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-100 dark:border-white/5 flex flex-col gap-3 animate-in fade-in duration-150">
                <div className="grid grid-cols-4 gap-2 pt-2">
                  {UPI_APPS.map((app) => {
                    const selected = upiMode === 'app' && selectedUpiApp === app.id;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => {
                          setUpiMode('app');
                          setSelectedUpiApp(app.id);
                          setValidationError('');
                        }}
                        className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 press-scale transition-all ${
                          selected
                            ? 'border-[#04BB49] bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/60'
                            : 'border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03]'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg text-[10px] font-extrabold flex items-center justify-center ${app.badgeColor}`}
                        >
                          {app.name.slice(0, 2).toUpperCase()}
                        </span>
                        <span className="text-[10.5px] font-bold text-slate-800 dark:text-slate-200">
                          {app.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <Input
                      label="Or Enter UPI ID / VPA"
                      placeholder="e.g. suriya@oksbi"
                      value={upiVpa}
                      onChange={(e) => {
                        setUpiVpa(e.target.value);
                        setUpiMode('vpa');
                        setVpaVerified(false);
                        setValidationError('');
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (upiVpa.includes('@')) {
                        setUpiMode('vpa');
                        setVpaVerified(true);
                        setValidationError('');
                      } else {
                        setValidationError('Enter a valid VPA containing @ to verify.');
                      }
                    }}
                    className={`h-[52px] px-3.5 rounded-2xl text-xs font-extrabold border shrink-0 press-scale ${
                      vpaVerified
                        ? 'bg-[#E8FBF0] border-[#04BB49] text-[#038334]'
                        : 'bg-slate-900 dark:bg-[#04BB49] border-transparent text-white'
                    }`}
                  >
                    {vpaVerified ? 'Verified ✓' : 'Verify'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* CATEGORY 2: CREDIT / DEBIT CARDS */}
          <div
            className={`rounded-2xl border transition-all overflow-hidden ${
              activeCategory === 'CARD'
                ? 'bg-white dark:bg-[#0B0F19] border-[#04BB49] shadow-sm'
                : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('CARD');
                setValidationError('');
              }}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                  <CreditCard3D size={25} />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block">
                    Credit &amp; Debit Cards
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                    Visa, Mastercard, RuPay &amp; Amex
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  activeCategory === 'CARD' ? 'border-[#04BB49] bg-[#04BB49]' : 'border-slate-300 dark:border-white/20'
                }`}
              >
                {activeCategory === 'CARD' && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>

            {activeCategory === 'CARD' && (
              <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-white/5 flex flex-col gap-3 animate-in fade-in duration-150">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCardMode('saved')}
                    className={`py-2 rounded-xl text-xs font-bold border press-scale ${
                      cardMode === 'saved'
                        ? 'border-[#04BB49] bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50 text-[#038334] dark:text-[#0ECD5A]'
                        : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Saved Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardMode('new')}
                    className={`py-2 rounded-xl text-xs font-bold border press-scale ${
                      cardMode === 'new'
                        ? 'border-[#04BB49] bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50 text-[#038334] dark:text-[#0ECD5A]'
                        : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    + New Card
                  </button>
                </div>

                {cardMode === 'saved' ? (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                        HDFC Millennia Visa
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                        •••• •••• •••• 4821 • Exp 09/29
                      </span>
                    </div>
                    <input
                      type="password"
                      maxLength={4}
                      value={savedCardCvv}
                      onChange={(e) => {
                        setSavedCardCvv(e.target.value.replace(/\D/g, ''));
                        setValidationError('');
                      }}
                      placeholder="CVV"
                      className="w-20 h-10 px-3 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-white/15 text-center font-mono text-xs font-bold outline-none focus:border-[#04BB49]"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <Input
                      label="Card Number"
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => {
                        setCardNumber(formatCardNumberInput(e.target.value));
                        setValidationError('');
                      }}
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <Input
                        label="Expiry (MM/YY)"
                        placeholder="08/29"
                        value={cardExpiry}
                        onChange={(e) => {
                          setCardExpiry(formatExpiryInput(e.target.value));
                          setValidationError('');
                        }}
                      />
                      <Input
                        label="CVV"
                        type="password"
                        placeholder="•••"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => {
                          setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                          setValidationError('');
                        }}
                      />
                    </div>
                    <Input
                      label="Name on Card"
                      placeholder="SURIYA K"
                      value={cardHolder}
                      onChange={(e) => {
                        setCardHolder(e.target.value);
                        setValidationError('');
                      }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* CATEGORY 3: WALLETS */}
          <div
            className={`rounded-2xl border transition-all overflow-hidden ${
              activeCategory === 'WALLET'
                ? 'bg-white dark:bg-[#0B0F19] border-[#04BB49] shadow-sm'
                : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('WALLET');
                setValidationError('');
              }}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center shrink-0">
                  <WalletPouch3D size={25} />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block">
                    Wallets &amp; Pay Later
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                    Amazon Pay, PhonePe Wallet, Simpl
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  activeCategory === 'WALLET' ? 'border-[#04BB49] bg-[#04BB49]' : 'border-slate-300 dark:border-white/20'
                }`}
              >
                {activeCategory === 'WALLET' && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>

            {activeCategory === 'WALLET' && (
              <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-white/5 flex flex-col gap-2 animate-in fade-in duration-150">
                {WALLETS.map((w) => {
                  const chosen = selectedWallet === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setSelectedWallet(w.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between press-scale ${
                        chosen
                          ? 'border-[#04BB49] bg-[#E8FBF0]/60 dark:bg-[#0A2E18]/50'
                          : 'border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03]'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white block">
                          {w.name}
                        </span>
                        <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                          {w.sub}
                        </span>
                      </div>
                      {chosen && <Check size={14} className="text-[#04BB49]" strokeWidth={2.8} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* CATEGORY 4: NETBANKING */}
          <div
            className={`rounded-2xl border transition-all overflow-hidden ${
              activeCategory === 'NETBANKING'
                ? 'bg-white dark:bg-[#0B0F19] border-[#04BB49] shadow-sm'
                : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('NETBANKING');
                setValidationError('');
              }}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center shrink-0">
                  <BankBuilding3D size={25} />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block">
                    Netbanking
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                    HDFC, ICICI, SBI, Axis &amp; 40+ Banks
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  activeCategory === 'NETBANKING' ? 'border-[#04BB49] bg-[#04BB49]' : 'border-slate-300 dark:border-white/20'
                }`}
              >
                {activeCategory === 'NETBANKING' && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>

            {activeCategory === 'NETBANKING' && (
              <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-white/5 flex flex-col gap-3 animate-in fade-in duration-150">
                <div className="grid grid-cols-2 gap-2">
                  {BANKS.map((bk) => (
                    <button
                      key={bk.id}
                      type="button"
                      onClick={() => setSelectedBank(bk.id)}
                      className={`p-2.5 rounded-xl border text-xs font-bold press-scale ${
                        selectedBank === bk.id
                          ? 'border-[#04BB49] bg-[#E8FBF0]/70 dark:bg-[#0A2E18]/50 text-[#038334] dark:text-[#0ECD5A]'
                          : 'border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {bk.name}
                    </button>
                  ))}
                </div>
                <Select
                  label="Other Banks"
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                >
                  {[
                    ...BANKS.map((b) => ({ value: b.id, label: b.name })),
                    { value: 'KOTAK', label: 'Kotak Mahindra Bank' },
                    { value: 'YES', label: 'Yes Bank' },
                    { value: 'BOB', label: 'Bank of Baroda' },
                    { value: 'INDUS', label: 'IndusInd Bank' },
                  ].map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>
              </div>
            )}
          </div>

          {/* CATEGORY 5: PAY AFTER SERVICE / CASH */}
          <div
            className={`rounded-2xl border transition-all overflow-hidden ${
              activeCategory === 'CASH'
                ? 'bg-white dark:bg-[#0B0F19] border-[#04BB49] shadow-sm'
                : 'bg-white dark:bg-[#0B0F19] border-slate-200/80 dark:border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('CASH');
                setValidationError('');
              }}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center shrink-0">
                  <CashRupee3D size={25} />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block">
                    Pay After Service
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                    Cash or Technician QR once work finishes
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  activeCategory === 'CASH' ? 'border-[#04BB49] bg-[#04BB49]' : 'border-slate-300 dark:border-white/20'
                }`}
              >
                {activeCategory === 'CASH' && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>

            {activeCategory === 'CASH' && (
              <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-white/5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed animate-in fade-in duration-150">
                Collection status &amp; technician reference are recorded automatically after your resident sign-off.
              </div>
            )}
          </div>

          {/* Subtle Outcome Simulator for Local QA Testing (Section 9) */}
          {activeCategory !== 'CASH' && (
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-white/[0.03] text-[10.5px]">
              <span className="font-semibold text-slate-500 dark:text-slate-400">
                Gateway Simulation
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSimulateOutcome('success')}
                  className={`px-2 py-0.5 rounded-lg font-bold ${
                    simulateOutcome === 'success'
                      ? 'bg-[#E8FBF0] text-[#038334]'
                      : 'text-slate-400'
                  }`}
                >
                  Success
                </button>
                <button
                  type="button"
                  onClick={() => setSimulateOutcome('fail')}
                  className={`px-2 py-0.5 rounded-lg font-bold ${
                    simulateOutcome === 'fail'
                      ? 'bg-rose-100 text-crimson-600'
                      : 'text-slate-400'
                  }`}
                >
                  Test Fail
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grounded Sticky Pay Action */}
      <div className="sticky bottom-0 left-0 right-0 z-30 px-4 py-3 glass-dock border-t border-slate-200/80 dark:border-white/10">
        <Button
          onClick={handlePayNow}
          isLoading={gatewayState === 'processing'}
          icon={ShieldCheck}
          iconPosition="left"
          size="lg"
        >
          {activeCategory === 'CASH'
            ? `Place Booking (Pay ₹${finalPayable.toLocaleString('en-IN')} Later)`
            : `Pay ₹${finalPayable.toLocaleString('en-IN')} via ${activeCategory}`}
        </Button>
      </div>
    </div>
  );
};
