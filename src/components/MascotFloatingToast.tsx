import React from 'react';
import { CartoonMascot } from './CartoonMascots';
import { MascotId, MascotMood } from '../types';
import { cartoonAudio } from '../utils/audio';
import { X } from 'lucide-react';

export interface FloatingToastItem {
  id: string;
  mascotId: MascotId;
  mood?: MascotMood;
  title: string;
  message: string;
  badge?: string;
  badgeColor?: string;
  bgColor?: string;
  onClick?: () => void;
}

interface MascotFloatingToastProps {
  toasts: FloatingToastItem[];
  onDismiss: (id: string) => void;
}

export const MascotFloatingToastContainer: React.FC<MascotFloatingToastProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div 
      id="mascot-toast-container"
      className="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          id={`toast-${toast.id}`}
          onClick={() => {
            if (toast.onClick) {
              cartoonAudio.playPop();
              toast.onClick();
            }
          }}
          className="pointer-events-auto relative flex items-start gap-3 bg-white border-3 border-black p-3.5 rounded-2xl shadow-[5px_5px_0px_#1A1A1A] animate-in slide-in-from-top-4 duration-300 transition-all hover:scale-[1.02] cursor-pointer overflow-hidden"
          style={{ backgroundColor: toast.bgColor || '#FFFFFF' }}
        >
          {/* Top colored strip */}
          <div 
            className="absolute top-0 left-0 right-0 h-1.5 border-b-2 border-black" 
            style={{ backgroundColor: toast.badgeColor || '#FFDE03' }}
          />

          {/* Mascot Avatar */}
          <div className="shrink-0 pt-1">
            <CartoonMascot
              id={toast.mascotId}
              mood={toast.mood || 'happy'}
              customSize={48}
              animate={true}
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 pr-6">
            <div className="flex items-center gap-1.5 flex-wrap">
              {toast.badge && (
                <span 
                  className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full border-1.5 border-black tracking-wide"
                  style={{ backgroundColor: toast.badgeColor || '#FFDE03' }}
                >
                  {toast.badge}
                </span>
              )}
              <h4 className="font-extrabold text-sm text-black truncate">
                {toast.title}
              </h4>
            </div>

            <p className="text-xs text-gray-700 font-medium leading-tight mt-1 line-clamp-2">
              {toast.message}
            </p>
          </div>

          {/* Dismiss button */}
          <button
            id={`dismiss-toast-${toast.id}`}
            onClick={(e) => {
              e.stopPropagation();
              cartoonAudio.playPop();
              onDismiss(toast.id);
            }}
            className="absolute top-2.5 right-2.5 w-6 h-6 rounded-lg border-2 border-black bg-gray-100 hover:bg-red-200 text-black flex items-center justify-center cursor-pointer active:scale-90 transition-transform"
          >
            <X className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>
      ))}
    </div>
  );
};
