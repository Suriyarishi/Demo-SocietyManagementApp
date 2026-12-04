import React, { useState } from 'react';

export const SERVICE_IMAGE_URLS = {
  cleaning: '/assets/home-services/deep-cleaning.jpg',
  ac: '/assets/home-services/ac-service.jpg',
  plumbing: '/assets/home-services/plumbing-repair.jpg',
  electrical: '/assets/home-services/electrical-repair.jpg',
  appliance: '/assets/home-services/appliance-repair.jpg',
  carpentry: '/assets/home-services/carpentry-repair.jpg',
  painting: '/assets/home-services/painting-renovation.jpg',
  pest: '/assets/home-services/pest-control.jpg',
  sofa: '/assets/home-services/sofa-carpet-clean.jpg',
  movers: '/assets/home-services/packers-movers.jpg',
  improve: '/assets/home-services/home-improvement.jpg',
  laundry: '/assets/home-services/laundry-dryclean.jpg',
  legal: '/assets/home-services/rental-legal.jpg',
  festive: '/assets/home-services/festival-prep.jpg',
} as const;

const DIRECT_CATEGORY_MAP: Record<string, string> = {
  cat_cleaning: SERVICE_IMAGE_URLS.cleaning,
  home_cleaning: SERVICE_IMAGE_URLS.cleaning,
  cleaning: SERVICE_IMAGE_URLS.cleaning,
  cat_ac: SERVICE_IMAGE_URLS.ac,
  ac: SERVICE_IMAGE_URLS.ac,
  cat_appliance: SERVICE_IMAGE_URLS.appliance,
  appliance: SERVICE_IMAGE_URLS.appliance,
  cat_electrical: SERVICE_IMAGE_URLS.electrical,
  electrical: SERVICE_IMAGE_URLS.electrical,
  cat_plumbing: SERVICE_IMAGE_URLS.plumbing,
  plumbing: SERVICE_IMAGE_URLS.plumbing,
  cat_carpentry: SERVICE_IMAGE_URLS.carpentry,
  carpentry: SERVICE_IMAGE_URLS.carpentry,
  cat_painting: SERVICE_IMAGE_URLS.painting,
  painting: SERVICE_IMAGE_URLS.painting,
  cat_pest: SERVICE_IMAGE_URLS.pest,
  pest: SERVICE_IMAGE_URLS.pest,
  cat_sofa: SERVICE_IMAGE_URLS.sofa,
  sofa: SERVICE_IMAGE_URLS.sofa,
  cat_packers: SERVICE_IMAGE_URLS.movers,
  movers: SERVICE_IMAGE_URLS.movers,
  cat_improve: SERVICE_IMAGE_URLS.improve,
  improve: SERVICE_IMAGE_URLS.improve,
  cat_laundry: SERVICE_IMAGE_URLS.laundry,
  laundry: SERVICE_IMAGE_URLS.laundry,
  grp_legal: SERVICE_IMAGE_URLS.legal,
  legal: SERVICE_IMAGE_URLS.legal,
  grp_festival: SERVICE_IMAGE_URLS.festive,
  festive: SERVICE_IMAGE_URLS.festive,
  grp_instant: SERVICE_IMAGE_URLS.plumbing,
  instant: SERVICE_IMAGE_URLS.plumbing,
};

/** Maps a service category ID, key, or safe text hint deterministically to a local photo URL */
export function resolveServiceImageUrl(categoryOrText?: string): string {
  const raw = (categoryOrText || '').trim().toLowerCase();
  if (!raw) return SERVICE_IMAGE_URLS.cleaning;

  if (DIRECT_CATEGORY_MAP[raw]) {
    return DIRECT_CATEGORY_MAP[raw];
  }

  for (const [k, url] of Object.entries(DIRECT_CATEGORY_MAP)) {
    if (k.startsWith('cat_') || k.startsWith('grp_')) {
      if (raw.includes(k)) return url;
    }
  }

  if (/(^|[^a-z])ac([^a-z]|$)/.test(raw) || raw.includes('cool') || raw.includes('air cond')) {
    return SERVICE_IMAGE_URLS.ac;
  }
  if (raw.includes('sofa') || raw.includes('carpet') || raw.includes('mattress') || raw.includes('upholstery')) {
    return SERVICE_IMAGE_URLS.sofa;
  }
  if (raw.includes('pest') || raw.includes('cockroach') || raw.includes('termite') || raw.includes('mosquito') || raw.includes('rodent')) {
    return SERVICE_IMAGE_URLS.pest;
  }
  if (raw.includes('paint') || raw.includes('waterproof') || raw.includes('renovat') || raw.includes('touch-up')) {
    return SERVICE_IMAGE_URLS.painting;
  }
  if (raw.includes('packer') || raw.includes('shifting') || raw.includes('tempo') || raw.includes('loading')) {
    return SERVICE_IMAGE_URLS.movers;
  }
  if (raw.includes('laundry') || raw.includes('dry clean') || raw.includes('ironing') || raw.includes('wash &')) {
    return SERVICE_IMAGE_URLS.laundry;
  }
  if (raw.includes('legal') || raw.includes('rental') || raw.includes('agreement') || raw.includes('biometric')) {
    return SERVICE_IMAGE_URLS.legal;
  }
  if (raw.includes('festiv') || raw.includes('diwali') || raw.includes('balcony lighting')) {
    return SERVICE_IMAGE_URLS.festive;
  }
  if (raw.includes('improvement') || raw.includes('consultation') || raw.includes('interior work') || raw.includes('fixture')) {
    return SERVICE_IMAGE_URLS.improve;
  }
  if (raw.includes('plumb') || raw.includes('tap') || raw.includes('sink') || raw.includes('drain') || raw.includes('pipe leak') || raw.includes('flush')) {
    return SERVICE_IMAGE_URLS.plumbing;
  }
  if (raw.includes('elect') || raw.includes('switchboard') || raw.includes('fan') || raw.includes('mcb') || raw.includes('wiring') || raw.includes('inverter')) {
    return SERVICE_IMAGE_URLS.electrical;
  }
  if (raw.includes('appliance') || raw.includes('geyser') || /(^|[^a-z])ro([^a-z]|$)/.test(raw) || raw.includes('purifier') || raw.includes('washing machine') || raw.includes('refrigerator')) {
    return SERVICE_IMAGE_URLS.appliance;
  }
  if (raw.includes('carp') || raw.includes('door') || raw.includes('lock') || raw.includes('cupboard') || raw.includes('hinge') || raw.includes('curtain rod') || raw.includes('drilling')) {
    return SERVICE_IMAGE_URLS.carpentry;
  }
  return SERVICE_IMAGE_URLS.cleaning;
}

interface ServiceImageThumbProps {
  hint?: string;
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallback?: React.ReactNode;
}

/**
 * Reusable aspect-safe thumbnail wrapper with automatic fallback if asset fails to load.
 */
export const ServiceImageThumb: React.FC<ServiceImageThumbProps> = ({
  hint,
  src,
  alt,
  className = 'w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 overflow-hidden shrink-0',
  imgClassName = 'w-full h-full object-cover',
  fallback,
}) => {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = src || resolveServiceImageUrl(hint);

  return (
    <div className={className}>
      {!failed ? (
        <img
          src={resolvedSrc}
          alt={alt}
          loading="lazy"
          className={imgClassName}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          {fallback ?? null}
        </div>
      )}
    </div>
  );
};
