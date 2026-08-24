import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CartoonMascot } from './CartoonMascots';
import { MascotId, MascotMood } from '../types';
import { cartoonAudio } from '../utils/audio';
import { X, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export interface MascotPopupConfig {
  isOpen: boolean;
  mascotId: MascotId;
  mood?: MascotMood;
  title: string;
  message: string;
  subMessage?: string;
  type?: 'success' | 'alert' | 'info' | 'registration-flow' | 'celebration' | 'canteen';
  confirmText?: string;
  secondaryText?: string;
  onConfirm?: () => void;
  onSecondary?: () => void;
  onClose: () => void;
  // Multi-step flow support
  steps?: {
    mascotId: MascotId;
    mood: MascotMood;
    title: string;
    message: string;
    durationMs?: number;
  }[];
}

export const MascotPopupModal: React.FC<MascotPopupConfig> = ({
  isOpen,
  mascotId,
  mood = 'happy',
  title,
  message,
  subMessage,
  type = 'info',
  confirmText = 'Awesome! Got it! 🚀',
  secondaryText,
  onConfirm,
  onSecondary,
  onClose,
  steps,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isProcessingSteps, setIsProcessingSteps] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setIsProcessingSteps(false);
      return;
    }

    // Play initial sound
    if (type === 'success' || type === 'celebration') {
      cartoonAudio.playSuccess();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFDE03', '#FF85A2', '#00E5FF', '#A78BFA', '#16A34A'],
        });
      } catch {
        // ignore
      }
    } else if (type === 'alert') {
      cartoonAudio.playAlert();
    } else {
      cartoonAudio.playBoing();
    }

    // If multi-step is provided, animate through steps!
    if (steps && steps.length > 0) {
      setIsProcessingSteps(true);
      let stepTimer: NodeJS.Timeout;
      
      const runStep = (index: number) => {
        if (index < steps.length - 1) {
          cartoonAudio.playPop();
          const duration = steps[index].durationMs || 1200;
          stepTimer = setTimeout(() => {
            setCurrentStepIndex(index + 1);
            runStep(index + 1);
          }, duration);
        } else {
          // Final step
          setIsProcessingSteps(false);
          cartoonAudio.playSuccess();
          try {
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.5 },
              colors: ['#FFDE03', '#FF85A2', '#00E5FF', '#A78BFA'],
            });
          } catch {
            // ignore
          }
        }
      };

      runStep(0);

      return () => {
        if (stepTimer) clearTimeout(stepTimer);
      };
    }
  }, [isOpen, steps, type]);

  if (!isOpen) return null;

  const currentStep = steps && steps.length > 0 ? steps[currentStepIndex] : null;
  const activeMascot = currentStep ? currentStep.mascotId : mascotId;
  const activeMood = currentStep ? currentStep.mood : mood;
  const activeTitle = currentStep ? currentStep.title : title;
  const activeMessage = currentStep ? currentStep.message : message;

  const handleConfirm = () => {
    cartoonAudio.playPop();
    if (onConfirm) onConfirm();
    onClose();
  };

  const handleSecondary = () => {
    cartoonAudio.playPop();
    if (onSecondary) onSecondary();
    onClose();
  };

  return (
    <div 
      id="mascot-popup-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isProcessingSteps) onClose();
      }}
    >
      <div 
        id="mascot-popup-dialog"
        className="relative w-full max-w-md bg-white border-4 border-black rounded-3xl p-6 shadow-[10px_10px_0px_#1A1A1A] transition-all transform animate-in zoom-in-95 duration-200 overflow-hidden"
      >
        {/* Top Decorative Banner */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-linear-to-r from-[#FFDE03] via-[#FF85A2] to-[#00E5FF] border-b-3 border-black"></div>

        {/* Close Button */}
        {!isProcessingSteps && (
          <button
            id="mascot-popup-close-btn"
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="absolute top-6 right-6 w-9 h-9 rounded-xl border-3 border-black bg-[#FFE4E1] hover:bg-[#FF85A2] text-black font-black flex items-center justify-center shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer z-20"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        )}

        {/* Multi-step progress indicator if active */}
        {steps && steps.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-3 mb-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2.5 rounded-full border-2 border-black transition-all duration-300 ${
                  i === currentStepIndex
                    ? 'w-8 bg-[#FFDE03]'
                    : i < currentStepIndex
                    ? 'w-4 bg-[#86EFAC]'
                    : 'w-4 bg-gray-200'
                }`}
              />
            ))}
          </div>
        )}

        {/* Mascot Center Stage */}
        <div className="flex flex-col items-center justify-center text-center mt-2">
          <div className="relative mb-2">
            <CartoonMascot
              id={activeMascot}
              mood={activeMood}
              size="lg"
              animate={true}
            />
            {/* Sparkles / Effects */}
            <div className="absolute -top-2 -right-4 animate-spin duration-3000">
              <Sparkles className="w-7 h-7 text-[#FFDE03] fill-[#FFDE03]" />
            </div>
          </div>

          {/* Speech Bubble / Cartoon Card */}
          <div className="w-full bg-[#FFFBEB] border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_#000] relative text-left mb-4">
            {/* Speech Bubble Arrow */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-black"></div>
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[10px] border-b-[#FFFBEB] z-10"></div>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">
                {activeMascot === 'tora' ? '🐯' : activeMascot === 'shiba' ? '🐶' : activeMascot === 'foxy' ? '🦊' : activeMascot === 'penta' ? '🐧' : '🐻'}
              </span>
              <h3 className="font-extrabold text-lg text-black tracking-wide font-['Fredoka']">
                {activeTitle}
              </h3>
            </div>

            <p className="text-gray-800 text-sm font-semibold leading-relaxed mt-1">
              {activeMessage}
            </p>

            {subMessage && (
              <p className="text-xs font-bold text-gray-600 mt-2 pt-2 border-t-2 border-dashed border-gray-300">
                {subMessage}
              </p>
            )}

            {isProcessingSteps && (
              <div className="flex items-center gap-2 mt-3 text-xs font-black text-amber-700 bg-amber-100 p-2 rounded-xl border-2 border-amber-400 animate-pulse">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-ping"></div>
                Campus server talking with mascot...
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {!isProcessingSteps && (
            <div className="w-full flex flex-col sm:flex-row items-center gap-3">
              {secondaryText && (
                <button
                  id="mascot-popup-secondary-btn"
                  onClick={handleSecondary}
                  className="w-full sm:w-1/2 py-3 px-4 rounded-2xl border-3 border-black bg-white hover:bg-gray-100 text-black font-extrabold text-sm shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                >
                  {secondaryText}
                </button>
              )}

              <button
                id="mascot-popup-confirm-btn"
                onClick={handleConfirm}
                className={`w-full ${secondaryText ? 'sm:w-1/2' : ''} py-3.5 px-4 rounded-2xl border-3 border-black bg-[#FFDE03] hover:bg-[#FACC15] text-black font-black text-base shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2`}
              >
                <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                {confirmText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
