import React from 'react';
import { PlayfulCampusVideo } from './PlayfulCampusVideo';
import { cartoonAudio } from '../utils/audio';
import { X, Film, Sparkles } from 'lucide-react';

interface CampusReelsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusReelsModal: React.FC<CampusReelsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white border-5 border-black rounded-[36px] overflow-hidden shadow-[12px_12px_0px_rgba(0,0,0,0.6)] flex flex-col relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#FFDE03] p-4 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center">
              <Film className="w-4 h-4 text-[#FFDE03]" />
            </div>
            <div>
              <h2 className="text-lg font-black text-black font-['Fredoka']">
                MSEC Playful Campus Reels 🎬
              </h2>
              <p className="text-[11px] font-bold text-gray-800">
                Watch fest trailers, verification scans & mascot dance reels
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="w-9 h-9 rounded-xl border-3 border-black bg-white hover:bg-red-100 text-black font-black flex items-center justify-center shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Video Player Body */}
        <div className="p-4 bg-[#FAFAF9] space-y-3">
          <PlayfulCampusVideo
            initialReelId="welcome-fest"
            compact={false}
            overlayBadge="Campus Special"
          />

          <div className="bg-[#FFFBEB] border-2 border-black rounded-2xl p-3 flex items-center gap-2 text-xs font-bold text-gray-700">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              Tap the reaction emojis (<span className="text-sm">🔥 🚀 🐯 🎉</span>) on the video player to blast live animated reactions!
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-white border-t-3 border-black flex items-center justify-end">
          <button
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="px-5 py-2.5 bg-[#FFDE03] hover:bg-[#FACC15] border-3 border-black rounded-xl font-black text-xs shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            Back to Campus 🐾
          </button>
        </div>
      </div>
    </div>
  );
};
