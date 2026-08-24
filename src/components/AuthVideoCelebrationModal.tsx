import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CartoonMascot } from './CartoonMascots';
import { MascotId } from '../types';
import { cartoonAudio } from '../utils/audio';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Flame, 
  Award,
  Ticket
} from 'lucide-react';

export type AuthVideoType = 'login' | 'register' | 'event-register';

interface AuthVideoCelebrationModalProps {
  isOpen: boolean;
  type: AuthVideoType;
  studentName: string;
  studentId: string;
  department?: string;
  mascotId: MascotId;
  eventTitle?: string;
  onEnterApp: () => void;
}

export const AuthVideoCelebrationModal: React.FC<AuthVideoCelebrationModalProps> = ({
  isOpen,
  type,
  studentName,
  studentId,
  department = 'Computer Science & Eng',
  mascotId,
  eventTitle,
  onEnterApp,
}) => {
  const [videoProgress, setVideoProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVideoProgress(0);
      setStepIndex(0);
      cartoonAudio.playSuccess();

      // Fire confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFDE03', '#FF85A2', '#38BDF8', '#86EFAC', '#A78BFA'],
        });
      } catch {
        // ignore
      }

      // Progress timer simulating video timeline
      const interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          const next = prev + 2;
          if (next > 35 && next <= 70) setStepIndex(1);
          else if (next > 70) setStepIndex(2);
          return next;
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white border-5 border-black rounded-[36px] overflow-hidden shadow-[14px_14px_0px_rgba(0,0,0,0.5)] flex flex-col relative animate-in zoom-in-95 duration-300 max-h-[92vh]">
        
        {/* Top Video Header */}
        <div className="bg-[#1A1A1A] text-white p-3.5 flex items-center justify-between border-b-4 border-black">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-black text-[#FFDE03] font-['Fredoka'] tracking-wider">
              {type === 'login' ? '🎬 LOGIN VERIFICATION REEL' : type === 'register' ? '🎉 WELCOME TO MSEC CAMPUS' : '🎟️ EVENT PASS CONFIRMED'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const next = !isMuted;
                setIsMuted(next);
                cartoonAudio.setMuted(next);
                if (!next) cartoonAudio.playVideoJingle();
              }}
              className="p-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-white text-xs border border-gray-600 cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-green-400" />}
            </button>
            <span className="text-[10px] bg-[#FF85A2] text-black px-2 py-0.5 rounded-full font-black border border-black">
              1080p 60FPS
            </span>
          </div>
        </div>

        {/* Video Reel Screen Viewport */}
        <div className="relative bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#020617] h-64 sm:h-72 flex flex-col items-center justify-between p-4 overflow-hidden border-b-4 border-black">
          
          {/* Animated Background Spotlights */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#FFDE03] rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-[#FF85A2] rounded-full blur-2xl animate-pulse delay-500" />
          </div>

          {/* Top Stamp Tag */}
          <div className="z-10 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-black text-white flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>MSEC Official Mascot Security clearance</span>
          </div>

          {/* Center Mascot Video Action */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            {stepIndex === 0 && (
              <div className="flex items-center justify-center gap-2 animate-bounce">
                <CartoonMascot id="shiba" mood="thinking" customSize={90} animate={true} />
                <div className="bg-white/95 border-3 border-cyan-400 rounded-2xl p-2.5 shadow-[0_0_15px_#22d3ee] text-black">
                  <div className="text-[10px] font-black text-cyan-800">🔍 SCANNING ID CARD</div>
                  <div className="text-xs font-black font-mono">{studentId}</div>
                  <div className="text-[9px] text-gray-500 font-bold">Verifying biometrics...</div>
                </div>
              </div>
            )}

            {stepIndex === 1 && (
              <div className="flex items-center justify-center gap-2 animate-pulse">
                <CartoonMascot id="foxy" mood="excited" customSize={95} animate={true} />
                <div className="bg-white/95 border-3 border-amber-400 rounded-2xl p-2.5 shadow-[0_0_15px_#f59e0b] text-black">
                  <div className="text-[10px] font-black text-amber-800">⚡ PERKS UNLOCKED</div>
                  <div className="text-xs font-black">+100 Welcome XP!</div>
                  <div className="text-[9px] text-gray-500 font-bold">Canteen token ready 🍕</div>
                </div>
              </div>
            )}

            {stepIndex === 2 && (
              <div className="flex items-end justify-center -space-x-3 scale-105">
                <div className="animate-bounce duration-500">
                  <CartoonMascot id={mascotId} mood="celebrating" customSize={110} animate={true} />
                </div>
                <div className="animate-bounce duration-700">
                  <CartoonMascot id="tora" mood="celebrating" customSize={80} animate={true} />
                </div>
              </div>
            )}
          </div>

          {/* Subtitle Caption Strip */}
          <div className="w-full bg-white/95 border-2 border-black rounded-2xl p-2 z-10 flex items-center gap-2 shadow-[2px_2px_0px_#000]">
            <div className="w-6 h-6 rounded-lg bg-[#FFDE03] border-2 border-black flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-black" />
            </div>
            <p className="text-xs font-black text-black truncate">
              {stepIndex === 0
                ? `Scanning credentials for ${studentName}...`
                : stepIndex === 1
                ? `Syncing department: ${department}`
                : `Woohoo! All cleared! Welcome, ${studentName}! 🎉`}
            </p>
          </div>

          {/* Progress Timeline Scrubber */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/50">
            <div
              className="h-full bg-gradient-to-r from-[#FFDE03] via-[#FF85A2] to-[#38BDF8] transition-all duration-75"
              style={{ width: `${videoProgress}%` }}
            />
          </div>
        </div>

        {/* Video Celebration Summary Card */}
        <div className="p-4 sm:p-5 bg-[#FFFBEB] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-black font-['Fredoka']">
                {type === 'login' ? `Welcome Back, ${studentName}! 🚀` : type === 'register' ? `Registered Successfully! 🎓` : `Seat Locked: ${eventTitle} 🎟️`}
              </h3>
              <p className="text-xs font-bold text-gray-600">
                {type === 'login' ? 'Your student portal is live with 45+ campus events.' : type === 'register' ? 'Your new student card and mascot companion are activated.' : 'Your digital entry pass is now stored in My Passes.'}
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-[#FFDE03] border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] shrink-0">
              <CartoonMascot id={mascotId} mood="wink" customSize={36} animate={false} />
            </div>
          </div>

          {/* Perks Grid */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white border-2 border-black rounded-xl p-2 text-center shadow-[2px_2px_0px_#000]">
              <Flame className="w-4 h-4 text-red-500 mx-auto mb-0.5" />
              <div className="text-[10px] font-bold text-gray-500">Starter XP</div>
              <div className="text-xs font-black text-black">+100 XP</div>
            </div>
            <div className="bg-white border-2 border-black rounded-xl p-2 text-center shadow-[2px_2px_0px_#000]">
              <Award className="w-4 h-4 text-amber-500 mx-auto mb-0.5" />
              <div className="text-[10px] font-bold text-gray-500">Mascot</div>
              <div className="text-xs font-black text-black uppercase">{mascotId}</div>
            </div>
            <div className="bg-white border-2 border-black rounded-xl p-2 text-center shadow-[2px_2px_0px_#000]">
              <Ticket className="w-4 h-4 text-blue-500 mx-auto mb-0.5" />
              <div className="text-[10px] font-bold text-gray-500">Status</div>
              <div className="text-xs font-black text-emerald-600">Active ✅</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => {
                cartoonAudio.playBoing();
                setVideoProgress(0);
                setStepIndex(0);
                if (!isMuted) cartoonAudio.playVideoJingle();
              }}
              className="px-3 py-3 rounded-2xl bg-white hover:bg-gray-100 border-3 border-black text-black font-black text-xs shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1 cursor-pointer"
              title="Replay Video"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay</span>
            </button>

            <button
              onClick={() => {
                cartoonAudio.playSuccess();
                onEnterApp();
              }}
              className="flex-1 py-3 bg-[#FFDE03] hover:bg-[#FACC15] border-3 border-black rounded-2xl text-black font-black text-sm shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enter Campus Portal 🚀</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
