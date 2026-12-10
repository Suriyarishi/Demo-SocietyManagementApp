import React, { useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Button } from '../../../components/UIComponents';
import { PrivacyShield3D, TicketSla3D } from '../../../components/3d/Module3DIcons';
import { ServiceImageThumb } from './ServiceImageThumb';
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
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'Scheduled' | 'Completed'>('all');

  const visibleBookings = bookings.filter(
    (bk) => filterTab === 'all' || bk.status === filterTab
  );

  return (
    <div className="w-full min-h-full flex flex-col justify-between bg-[#E0FFE9] dark:bg-[#070A11] pb-6 text-left animate-in fade-in duration-200">
      <div className="flex flex-col gap-4">
        {/* Clean Sticky Header */}
        <header className="px-4 py-3 bg-[#E0FFE9]/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl border-b border-[#BDEBD9] dark:border-white/10 sticky top-0 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 press-scale"
              aria-label="Back to Services"
            >
              <ArrowLeft size={18} strokeWidth={2.3} />
            </button>
            <div>
              <h2 className="text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                My Bookings
              </h2>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                {bookings.length} {bookings.length === 1 ? 'visit' : 'visits'} recorded
              </span>
            </div>
          </div>

          <div className="w-9 h-9 rounded-xl bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/25 flex items-center justify-center">
            <TicketSla3D size={19} />
          </div>
        </header>

        {/* Segmented Filter Control */}
        <div className="px-4">
          <div className="p-1 rounded-2xl bg-slate-100/90 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-white/10 grid grid-cols-3 gap-1">
            {[
              { id: 'all', label: `All (${bookings.length})` },
              {
                id: 'Scheduled',
                label: `Upcoming (${bookings.filter((b) => b.status === 'Scheduled').length})`,
              },
              {
                id: 'Completed',
                label: `Past (${bookings.filter((b) => b.status === 'Completed').length})`,
              },
            ].map((tab) => {
              const active = filterTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id as any)}
                  className={`py-2 rounded-xl text-[11.5px] font-bold transition-all press-scale ${
                    active
                      ? 'bg-white dark:bg-[#04BB49] text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bookings Feed */}
        <div className="px-4 flex flex-col gap-3">
          {visibleBookings.length > 0 ? (
            visibleBookings.map((bk) => {
              const isScheduled = bk.status === 'Scheduled';
              return (
                <div
                  key={bk.id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <ServiceImageThumb
                        src={bk.imageUrl}
                        hint={bk.title}
                        alt={bk.title}
                        className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 overflow-hidden shrink-0"
                        fallback={<PrivacyShield3D size={22} />}
                      />
                      <div className="min-w-0">
                        <span className="text-[10.5px] font-mono font-bold text-[#038334] dark:text-[#0ECD5A] block">
                          #{bk.id}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug truncate">
                          {bk.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide shrink-0 ${
                        isScheduled
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'bg-[#E8FBF0] text-[#038334] dark:bg-[#0A2E18] dark:text-[#0ECD5A]'
                      }`}
                    >
                      {bk.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 bg-slate-50/90 dark:bg-white/[0.03] px-3 py-2 rounded-xl">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar size={12} className="text-slate-400" />
                      {bk.dateStr}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold">
                      <Clock size={12} className="text-slate-400" />
                      {bk.slotStr}
                    </span>
                  </div>

                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-[#04BB49]" />
                      {bk.promoApplied
                        ? `Coupon ${bk.promoApplied} applied`
                        : `${bk.itemsCount} ${bk.itemsCount === 1 ? 'service' : 'services'}`}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                      ₹{bk.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-white/10 text-center flex flex-col items-center gap-2.5">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center">
                <TicketSla3D size={28} />
              </div>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                No {filterTab === 'all' ? '' : filterTab.toLowerCase()} bookings yet
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[240px]">
                Book a verified technician or home cleaning visit for your flat.
              </p>
            </div>
          )}

          {/* Balanced Action Card Inline (No Awkward Bottom Void Gap) */}
          <div className="p-4 rounded-2xl bg-[#E8FBF0]/60 dark:bg-[#0A2E18]/40 border border-[#04BB49]/25 flex flex-col gap-3 mt-1">
            <div className="flex items-center gap-2.5">
              <Sparkles size={16} className="text-[#04BB49] shrink-0" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                Need another visit or quick repair?
              </span>
            </div>
            <Button size="md" onClick={onBrowseServices}>
              Explore Home Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
