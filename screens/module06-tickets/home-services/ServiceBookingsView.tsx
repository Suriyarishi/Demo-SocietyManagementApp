import React from 'react';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Badge, Button } from '../../../components/UIComponents';
import { PrivacyShield3D, TicketSla3D } from '../../../components/3d/Module3DIcons';
import type { ServiceBookingRecord } from './homeServicesData';

interface ServiceBookingsViewProps {
  bookings: ServiceBookingRecord[];
  onBack: () => void;
  onBrowseServices: () => void;
}

export const ServiceBookingsView: React.FC<ServiceBookingsViewProps> = ({
  bookings,
  onBack,
  onBrowseServices,
}) => (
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
              My Bookings
            </h2>
            <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 block">
              {bookings.length} active &amp; completed service visits
            </span>
          </div>
        </div>

        <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/40 flex items-center justify-center">
          <TicketSla3D size={20} />
        </div>
      </div>

      {/* Bookings Feed */}
      <div className="px-4 flex flex-col gap-3">
        {bookings.map((bk) => (
          <div key={bk.id} className="p-4 rounded-3xl glass-card flex flex-col gap-2.5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0">
                  <PrivacyShield3D size={20} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10.5px] font-mono font-bold text-cobalt-600 dark:text-cobalt-400 block">
                    #{bk.id}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
                    {bk.title}
                  </h3>
                </div>
              </div>

              <Badge variant={bk.status === 'Scheduled' ? 'cobalt' : 'emerald'} size="sm">
                {bk.status}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} />
                {bk.dateStr}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock size={12} />
                {bk.slotStr}
              </span>
            </div>

            <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                {bk.promoApplied ? `Promo: ${bk.promoApplied}` : `${bk.itemsCount} service booked`}
              </span>
              <span className="font-mono font-extrabold text-slate-900 dark:text-white">
                ₹{bk.amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="px-4 pt-4">
      <Button size="md" onClick={onBrowseServices}>
        Book Another Service
      </Button>
    </div>
  </div>
);
