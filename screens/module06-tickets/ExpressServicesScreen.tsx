import React, { useState } from 'react';
import {
  ArrowLeft,
  Wrench,
  Zap,
  Droplet,
  Home,
  ShieldCheck,
  Clock,
  Star,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Search
} from 'lucide-react';
import { Badge, Button } from '../../components/UIComponents';
import { ExpressToolbox3D } from '../../components/3d/Vector3DElements';
import {
  PlumbingWrench3D,
  MeterRecharge3D,
  CarpentryHammer3D,
  BathroomDroplet3D,
  CleaningSparkle3D,
  SearchOrb3D,
  PrivacyShield3D,
  TicketSla3D,
} from '../../components/3d/Module3DIcons';

export interface ExpressServiceItem {
  id: string;
  title: string;
  category: 'plumbing' | 'electrical' | 'carpentry' | 'appliance' | 'cleaning';
  price: number;
  etaMinutes: number;
  rating: number;
  jobsCompleted: number;
  description: string;
}

export const EXPRESS_CATALOG: ExpressServiceItem[] = [
  {
    id: 'srv_01',
    title: 'Tap Leakage & Flush Valve Repair',
    category: 'plumbing',
    price: 149,
    etaMinutes: 15,
    rating: 4.9,
    jobsCompleted: 342,
    description: 'Fix dripping faucets, washers, internal flush leaks, and mixer valves.',
  },
  {
    id: 'srv_02',
    title: 'Switchboard / Ceiling Fan Repair',
    category: 'electrical',
    price: 199,
    etaMinutes: 15,
    rating: 4.8,
    jobsCompleted: 420,
    description: 'Capacitor replacement, socket sparking fix, fan regulator, and MCB tripping.',
  },
  {
    id: 'srv_03',
    title: 'Door Lock & Handle Replacement',
    category: 'carpentry',
    price: 299,
    etaMinutes: 20,
    rating: 4.9,
    jobsCompleted: 184,
    description: 'Mortise lock fitting, balcony sliding door alignment, and hinge greasing.',
  },
  {
    id: 'srv_04',
    title: 'Kitchen Sink Drain De-clogging',
    category: 'plumbing',
    price: 249,
    etaMinutes: 15,
    rating: 4.7,
    jobsCompleted: 295,
    description: 'Manual snake cleaning of waste pipe, grease trap cleaning, and odor removal.',
  },
  {
    id: 'srv_05',
    title: 'RO Water Purifier Filter Check',
    category: 'appliance',
    price: 349,
    etaMinutes: 30,
    rating: 4.8,
    jobsCompleted: 210,
    description: 'TDS level calibration, sediment filter change, booster pump inspection.',
  },
  {
    id: 'srv_06',
    title: 'Balcony Mesh & Pigeon Netting Fix',
    category: 'cleaning',
    price: 499,
    etaMinutes: 45,
    rating: 4.9,
    jobsCompleted: 98,
    description: 'Nylon net tightening, hook re-securing, and bird repellent installation.',
  },
];

interface ExpressServicesScreenProps {
  onBack: () => void;
  onSelectService: (service: ExpressServiceItem) => void;
}

export const ExpressServicesScreen: React.FC<ExpressServicesScreenProps> = ({
  onBack,
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredServices = EXPRESS_CATALOG.filter((s) => {
    const matchesCat = activeCategory === 'all' || s.category === activeCategory;
    const matchesQuery =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="w-full min-h-full flex flex-col justify-between pb-24 text-left animate-in fade-in duration-300">
      <div className="flex flex-col gap-4">
        {/* Header Bar */}
        <div className="px-4 py-2.5 glass-dock sticky top-0 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="w-8 h-8 rounded-xl glass-pill flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors press-scale shrink-0"
            >
              <ArrowLeft size={16} strokeWidth={2.4} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-cobalt-600 dark:text-cobalt-400 uppercase tracking-widest truncate">
                  ON-DEMAND RESIDENCE CARE
                </span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                Express Home Services
              </h2>
            </div>
          </div>

          <Badge variant="emerald" icon={ShieldCheck} size="sm">
            Fixed Rates
          </Badge>
        </div>

        {/* 15-Minute Guarantee Banner (Redesigned with UI/UX Laws & 3D Centerpiece) */}
        <div className="px-4">
          <div className="p-4 rounded-3xl glass-card-elevated flex flex-col gap-3 relative overflow-hidden">
            {/* Top Gradient Accent & Ambient Studio Highlight */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#04BB49] via-[#0ECD5A] to-amber-400 opacity-85" />
            <div className="absolute -top-8 -right-8 w-28 h-28 bg-[#04BB49]/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header Row: Single-line Verification & Arrival Pill */}
            <div className="flex items-center justify-between gap-2 pt-0.5 relative z-10">
              <span className="text-[10.5px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1.5 whitespace-nowrap">
                <CleaningSparkle3D size={15} />
                <span>Society Verified Crew</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8FBF0] dark:bg-[#0A2E18] border border-[#04BB49]/30 text-[#038334] dark:text-[#0ECD5A] font-mono text-[10.5px] font-extrabold whitespace-nowrap shrink-0 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#04BB49] animate-pulse shrink-0" />
                <span>~15m Arrival</span>
              </span>
            </div>

            {/* Hero Body: 3D Visual Anchor + Concise Copy */}
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 shadow-2xs">
                <ExpressToolbox3D size={48} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                  Fixed Society Rates • Zero Haggle
                </h3>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  In-house police-verified association staff backed by a 30-day rework warranty.
                </p>
              </div>
            </div>

            {/* 3-Pillar Bento Trust Strip (Miller's Law Chunking) */}
            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200/70 dark:border-white/10 relative z-10">
              {[
                { label: 'Police Vetted', Icon3D: PrivacyShield3D },
                { label: 'Zero Haggle', Icon3D: MeterRecharge3D },
                { label: '30d Warranty', Icon3D: TicketSla3D },
              ].map(({ label, Icon3D }) => (
                <div
                  key={label}
                  className="px-2 py-1.5 rounded-xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 flex items-center justify-center gap-1.5"
                >
                  <Icon3D size={14} />
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="px-4">
          <div className="relative flex items-center h-[54px] rounded-2xl border border-slate-300/80 dark:border-obsidian-750 bg-slate-50/90 dark:bg-obsidian-900/90 hover:bg-slate-100/70 focus-within:bg-white dark:focus-within:bg-obsidian-900 focus-within:border-cobalt-600 dark:focus-within:border-cobalt-500 focus-within:ring-4 focus-within:ring-cobalt-500/15 shadow-2xs transition-all group">
            <div className="w-9 h-9 rounded-xl bg-white dark:bg-obsidian-800 border border-slate-200/90 dark:border-obsidian-700 shadow-2xs flex items-center justify-center shrink-0 ml-2 mr-2.5 pointer-events-none transition-colors">
              <SearchOrb3D size={18} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repair e.g. tap, fan, lock..."
              className="w-full h-full pr-10 bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm font-semibold outline-none"
            />
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="px-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'plumbing', label: 'Plumbing' },
              { id: 'electrical', label: 'Electrical' },
              { id: 'carpentry', label: 'Carpentry' },
              { id: 'appliance', label: 'Appliances' },
              { id: 'cleaning', label: 'Cleaning' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all press-scale ${
                  activeCategory === c.id
                    ? 'bg-cobalt-600 text-white shadow-sm ring-1 ring-cobalt-500/30'
                    : 'glass-pill text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards Catalog */}
        <div className="px-4 flex flex-col gap-3">
          {filteredServices.map((service) => {
            const ServiceIcon =
              service.category === 'plumbing'
                ? PlumbingWrench3D
                : service.category === 'electrical'
                  ? MeterRecharge3D
                  : service.category === 'carpentry'
                    ? CarpentryHammer3D
                    : service.category === 'appliance'
                      ? BathroomDroplet3D
                      : CleaningSparkle3D;

            return (
              <div
                key={service.id}
                onClick={() => onSelectService(service)}
                className="p-4 rounded-3xl glass-card hover:border-cobalt-500/60 transition-all cursor-pointer flex flex-col gap-2.5 press-scale shadow-sm"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="w-11 h-11 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200/80 dark:border-obsidian-750 shadow-2xs flex items-center justify-center shrink-0 mt-0.5">
                      <ServiceIcon size={26} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {service.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-base font-extrabold font-mono text-slate-900 dark:text-white block">
                      ₹{service.price}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">fixed rate</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Clock size={12} />
                      <span>~{service.etaMinutes}m Arrival</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star size={11} className="fill-current" />
                      <span>{service.rating} ({service.jobsCompleted})</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service);
                    }}
                    className="px-3 py-1 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 active:bg-cobalt-800 text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-transform press-scale"
                  >
                    <span>Book</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};