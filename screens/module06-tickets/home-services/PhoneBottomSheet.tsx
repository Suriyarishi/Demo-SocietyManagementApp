import React from 'react';
import { createPortal } from 'react-dom';

interface PhoneBottomSheetProps {
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Anchors a genuine bottom-docked modal sheet strictly inside MobileDeviceFrame's
 * inner viewport (`#mobile-screen-viewport`), avoiding centered desktop popups.
 */
export const PhoneBottomSheet: React.FC<PhoneBottomSheetProps> = ({
  onClose,
  children,
}) => {
  const portalTarget =
    typeof document !== 'undefined' ? document.getElementById('mobile-screen-viewport') : null;

  const content = (
    <div
      className={`${
        portalTarget ? 'absolute' : 'fixed'
      } inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex flex-col justify-end animate-in fade-in duration-200`}
      onClick={onClose}
    >
      <div
        className={`w-full ${
          portalTarget ? '' : 'max-w-[402px] mx-auto'
        } max-h-[82%] rounded-t-[28px] bg-white dark:bg-[#0B0F19] border-t border-slate-200/90 dark:border-white/10 shadow-[0_-18px_50px_rgba(0,0,0,0.22)] flex flex-col overflow-hidden text-left animate-in slide-in-from-bottom duration-300`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-11 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full" />
        </div>
        <div className="px-4 pt-1.5 pb-7 overflow-y-auto no-scrollbar flex flex-col gap-3.5">
          {children}
        </div>
      </div>
    </div>
  );

  return portalTarget ? createPortal(content, portalTarget) : content;
};
