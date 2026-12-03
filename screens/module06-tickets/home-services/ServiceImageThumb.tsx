import React, { useState } from 'react';

export const SERVICE_IMAGE_URLS = {
  cleaning: '/assets/home-services/deep-cleaning.jpg',
  ac: '/assets/home-services/ac-service.jpg',
  plumbing: '/assets/home-services/plumbing-repair.jpg',
  electrical: '/assets/home-services/electrical-repair.jpg',
  appliance: '/assets/home-services/appliance-repair.jpg',
  carpentry: '/assets/home-services/carpentry-repair.jpg',
} as const;

/** Maps a service category, ID, or title deterministically to a crisp local image path */
export function resolveServiceImageUrl(categoryOrText?: string): string {
  const key = (categoryOrText || '').toLowerCase();
  if (/(^|[^a-z])ac([^a-z]|$)/.test(key) || key.includes('cool') || key.includes('air cond')) {
    return SERVICE_IMAGE_URLS.ac;
  }
  if (
    key.includes('plumb') ||
    key.includes('tap') ||
    key.includes('sink') ||
    key.includes('drain') ||
    key.includes('leak') ||
    key.includes('flush')
  ) {
    return SERVICE_IMAGE_URLS.plumbing;
  }
  if (
    key.includes('elect') ||
    key.includes('switch') ||
    key.includes('fan') ||
    key.includes('light') ||
    key.includes('mcb') ||
    key.includes('wiring')
  ) {
    return SERVICE_IMAGE_URLS.electrical;
  }
  if (
    key.includes('appliance') ||
    key.includes('geyser') ||
    /(^|[^a-z])ro([^a-z]|$)/.test(key) ||
    key.includes('purifier') ||
    key.includes('washing') ||
    key.includes('washer') ||
    key.includes('fridge')
  ) {
    return SERVICE_IMAGE_URLS.appliance;
  }
  if (
    key.includes('carp') ||
    key.includes('door') ||
    key.includes('lock') ||
    key.includes('furn') ||
    key.includes('mover') ||
    key.includes('improve') ||
    key.includes('hinge')
  ) {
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
