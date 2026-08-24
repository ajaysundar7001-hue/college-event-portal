import React, { useState, useEffect, useRef } from 'react';
import { CartoonMascot } from './CartoonMascots';
import { MascotId } from '../types';
import { cartoonAudio } from '../utils/audio';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Tv, 
  Flame, 
  Heart, 
  Music, 
  CheckCircle2,
  Film
} from 'lucide-react';

export type VideoReelId = 'welcome-fest' | 'student-verify' | 'campus-tour' | 'mascot-party';

export interface VideoReel {
  id: VideoReelId;
  title: string;
  subtitle: string;
  duration: number; // in seconds
  mascotHost: MascotId;
  themeColor: string;
  captions: { time: number; text: string; mascot: MascotId }[];
}

export const CAMPUS_VIDEO_REELS: VideoReel[] = [
  {
    id: 'welcome-fest',
    title: '🐯 MSEC Fest Kickoff Reel',
    subtitle: 'Welcome to the wildest student symposium 2024!',
    duration: 8,
    mascotHost: 'tora',
    themeColor: '#FFDE03',
    captions: [
      { time: 0, text: '🎉 MSEC Grand Fest is officially OPEN!', mascot: 'tora' },
      { time: 2.5, text: '⚡ Over 45+ technical events & hackathons ready!', mascot: 'foxy' },
      { time: 5.5, text: '🐾 Grab your student passes and free canteen tokens!', mascot: 'penta' },
    ],
  },
  {
    id: 'student-verify',
    title: '🐶 Shiba ID Clearance Scan',
    subtitle: 'Instant student credential verification reel',
    duration: 7,
    mascotHost: 'shiba',
    themeColor: '#38BDF8',
    captions: [
      { time: 0, text: '🔍 Shiba Detective inspecting Student ID Card...', mascot: 'shiba' },
      { time: 2.2, text: '📡 Connecting to MSEC secure campus registry...', mascot: 'shiba' },
      { time: 4.8, text: '✅ Access GRANTED! Welcome aboard student!', mascot: 'shiba' },
    ],
  },
  {
    id: 'campus-tour',
    title: '🦊 Campus Life & Club Rush',
    subtitle: 'Hackathons, Robo-wars, and cafeteria fun!',
    duration: 8,
    mascotHost: 'foxy',
    themeColor: '#FB923C',
    captions: [
      { time: 0, text: '🚀 Welcome to Engineering & Innovation blocks!', mascot: 'foxy' },
      { time: 3.0, text: '🍕 Hot samosas and cold drinks ready at Canteen!', mascot: 'penta' },
      { time: 6.0, text: '🏆 Win trophies & climb the student XP leaderboard!', mascot: 'bubu' },
    ],
  },
  {
    id: 'mascot-party',
    title: '🎉 Mascot Celebration Dance',
    subtitle: 'All 5 buddies cheering for your registration!',
    duration: 7,
    mascotHost: 'tora',
    themeColor: '#FF85A2',
    captions: [
      { time: 0, text: '🎶 Drop the beat! Registration party started!', mascot: 'tora' },
      { time: 2.5, text: '✨ Seat reserved with official golden seal!', mascot: 'shiba' },
      { time: 5.0, text: '🐻 High five from the entire MSEC mascot squad!', mascot: 'bubu' },
    ],
  },
];

interface PlayfulCampusVideoProps {
  initialReelId?: VideoReelId;
  autoPlay?: boolean;
  compact?: boolean;
  overlayBadge?: string;
  onFinished?: () => void;
  className?: string;
}

interface FloatingEmoji {
  id: number;
  emoji: string;
  left: number;
}

export const PlayfulCampusVideo: React.FC<PlayfulCampusVideoProps> = ({
  initialReelId = 'welcome-fest',
  autoPlay = true,
  compact = false,
  overlayBadge,
  onFinished,
  className = '',
}) => {
  const [selectedReelId, setSelectedReelId] = useState<VideoReelId>(initialReelId);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [filterMode, setFilterMode] = useState<'normal' | 'cyber' | 'vhs' | 'pop'>('pop');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const activeReel = CAMPUS_VIDEO_REELS.find((r) => r.id === selectedReelId) || CAMPUS_VIDEO_REELS[0];

  // Current active caption
  const currentCaption = [...activeReel.captions]
    .reverse()
    .find((cap) => currentTime >= cap.time) || activeReel.captions[0];

  // Video progress animation loop
  useEffect(() => {
    let lastStamp = performance.now();

    const loop = (timestamp: number) => {
      if (isPlaying) {
        const delta = (timestamp - lastStamp) / 1000;
        setCurrentTime((prev) => {
          const next = prev + delta;
          if (next >= activeReel.duration) {
            if (onFinished) onFinished();
            return 0; // loop
          }
          return next;
        });
      }
      lastStamp = timestamp;
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlaying, activeReel, onFinished]);

  // Trigger floating reaction emoji
  const spawnReaction = (emoji: string) => {
    cartoonAudio.playPop();
    const id = Date.now() + Math.random();
    const left = Math.floor(15 + Math.random() * 70);
    setFloatingEmojis((prev) => [...prev, { id, emoji, left }]);

    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => item.id !== id));
    }, 2000);
  };

  const togglePlay = () => {
    cartoonAudio.playPop();
    if (!isPlaying && !isAudioMuted) {
      cartoonAudio.playVideoJingle();
    }
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    cartoonAudio.playBoing();
    setCurrentTime(0);
    setIsPlaying(true);
    if (!isAudioMuted) cartoonAudio.playVideoJingle();
  };

  const progressPercent = (currentTime / activeReel.duration) * 100;

  // Filter styles
  const getFilterStyle = () => {
    switch (filterMode) {
      case 'cyber':
        return 'hue-rotate-90 saturate-150 contrast-125';
      case 'vhs':
        return 'sepia-[0.3] contrast-125 brightness-105';
      case 'pop':
        return 'saturate-130 contrast-110';
      default:
        return '';
    }
  };

  return (
    <div className={`flex flex-col bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[6px_6px_0px_#000] ${className}`}>
      {/* Video Header / Channel Switcher */}
      <div className="bg-[#1A1A1A] text-white p-2 sm:p-3 flex items-center justify-between border-b-3 border-black">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#FF4B4B] border-2 border-white flex items-center justify-center animate-pulse">
            <Film className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#FFDE03] font-['Fredoka']">
                MSEC REELS • LIVE
              </span>
              {overlayBadge && (
                <span className="text-[10px] bg-[#FF85A2] text-black px-2 py-0.2 rounded-full font-black border border-black">
                  {overlayBadge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Video Reel Selector Pills */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {CAMPUS_VIDEO_REELS.map((reel) => (
            <button
              key={reel.id}
              onClick={() => {
                cartoonAudio.playPop();
                setSelectedReelId(reel.id);
                setCurrentTime(0);
                setIsPlaying(true);
                if (!isAudioMuted) cartoonAudio.playVideoJingle();
              }}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-black border-2 transition-all cursor-pointer whitespace-nowrap ${
                selectedReelId === reel.id
                  ? 'bg-[#FFDE03] text-black border-white scale-105 shadow-[2px_2px_0px_#000]'
                  : 'bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700'
              }`}
            >
              {reel.id === 'welcome-fest' ? '🐯 Hype' : reel.id === 'student-verify' ? '🐶 Scan' : reel.id === 'campus-tour' ? '🦊 Tour' : '🎉 Party'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Video Viewport Canvas */}
      <div className={`relative bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#020617] overflow-hidden select-none ${
        compact ? 'h-48 sm:h-52' : 'h-60 sm:h-68'
      } ${getFilterStyle()}`}>
        
        {/* Animated Background Stage Lights & Visuals */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#FFDE03] rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/2 -right-10 w-40 h-40 bg-[#FF85A2] rounded-full blur-3xl animate-pulse delay-700" />
          <div className="absolute -bottom-10 left-1/3 w-40 h-40 bg-[#38BDF8] rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Dynamic Video Scene Content based on Selected Reel */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between p-3">
          
          {/* Top Video Overlay Bar */}
          <div className="w-full flex items-center justify-between z-20">
            <span className="bg-black/60 backdrop-blur-sm text-[#FFDE03] border border-[#FFDE03]/40 px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
              {activeReel.title}
            </span>

            <div className="flex items-center gap-1">
              {/* Filter Switcher */}
              <button
                onClick={() => {
                  cartoonAudio.playPop();
                  const modes: ('normal' | 'pop' | 'cyber' | 'vhs')[] = ['pop', 'cyber', 'vhs', 'normal'];
                  const next = modes[(modes.indexOf(filterMode) + 1) % modes.length];
                  setFilterMode(next);
                }}
                className="bg-black/60 text-white border border-white/30 rounded-lg px-2 py-0.5 text-[9px] font-black cursor-pointer hover:bg-black/80"
                title="Change Video Filter"
              >
                FX: {filterMode.toUpperCase()}
              </button>

              {/* Sound Toggle */}
              <button
                onClick={() => {
                  const next = !isAudioMuted;
                  setIsAudioMuted(next);
                  if (!next) cartoonAudio.playVideoJingle();
                }}
                className="bg-black/60 text-white border border-white/30 rounded-lg p-1 text-[10px] cursor-pointer hover:bg-black/80"
                title={isAudioMuted ? 'Unmute Video Beat' : 'Mute Video Beat'}
              >
                {isAudioMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-green-400" />}
              </button>
            </div>
          </div>

          {/* Central Animated Scene */}
          <div className="flex-1 flex items-center justify-center relative w-full">
            {/* Reel 1: Welcome Fest */}
            {selectedReelId === 'welcome-fest' && (
              <div className="flex flex-col items-center justify-center relative">
                {/* Stage Spotlight */}
                <div className="absolute -inset-4 bg-yellow-400/20 rounded-full blur-xl animate-pulse" />
                
                <div className="flex items-end justify-center -space-x-3 z-10 scale-90 sm:scale-100">
                  <div className="animate-bounce duration-700">
                    <CartoonMascot id="shiba" mood="excited" customSize={compact ? 65 : 85} animate={true} />
                  </div>
                  <div className="animate-bounce duration-500 scale-110">
                    <CartoonMascot id="tora" mood="celebrating" customSize={compact ? 85 : 110} animate={true} />
                  </div>
                  <div className="animate-bounce duration-600">
                    <CartoonMascot id="foxy" mood="happy" customSize={compact ? 65 : 85} animate={true} />
                  </div>
                </div>

                {/* Flying Confetti Badges */}
                <div className="absolute top-0 -left-6 bg-[#FF85A2] text-black border-2 border-black rounded-lg px-2 py-0.5 text-[9px] font-black rotate-[-12deg] shadow-[2px_2px_0px_#000] animate-pulse">
                  🎟️ 45+ Fests!
                </div>
                <div className="absolute top-2 -right-6 bg-[#86EFAC] text-black border-2 border-black rounded-lg px-2 py-0.5 text-[9px] font-black rotate-[12deg] shadow-[2px_2px_0px_#000] animate-pulse delay-300">
                  🍕 Free Snacks!
                </div>
              </div>
            )}

            {/* Reel 2: Shiba Verification Scan */}
            {selectedReelId === 'student-verify' && (
              <div className="flex flex-col items-center justify-center relative w-full">
                {/* Laser scan line moving up and down */}
                <div 
                  className="absolute w-3/4 h-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee] z-20 transition-all duration-75"
                  style={{
                    top: `${20 + Math.sin(currentTime * 4) * 35}%`,
                  }}
                />

                <div className="flex items-center justify-center gap-3 z-10 scale-90 sm:scale-100">
                  <CartoonMascot id="shiba" mood="thinking" customSize={compact ? 80 : 100} animate={true} />
                  
                  {/* Cyber Student ID Card preview */}
                  <div className="bg-white/95 border-3 border-cyan-400 rounded-2xl p-2.5 shadow-[0_0_20px_rgba(34,211,238,0.4)] text-black w-40">
                    <div className="flex items-center justify-between border-b border-gray-300 pb-1 mb-1">
                      <span className="text-[9px] font-black text-cyan-700">MSEC VERIFIED</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
                    </div>
                    <div className="text-[10px] font-black">MSEC-STUDENT-2024</div>
                    <div className="text-[9px] text-gray-600 font-bold">Access: FULL UNLOCKED</div>
                    <div className="w-full h-1.5 bg-cyan-100 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full animate-pulse w-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reel 3: Campus Tour & Club Rush */}
            {selectedReelId === 'campus-tour' && (
              <div className="flex flex-col items-center justify-center relative scale-90 sm:scale-100">
                <div className="flex items-end justify-center -space-x-2 z-10">
                  <div className="animate-bounce duration-600">
                    <CartoonMascot id="foxy" mood="excited" customSize={compact ? 80 : 100} animate={true} />
                  </div>
                  <div className="animate-bounce duration-800">
                    <CartoonMascot id="penta" mood="celebrating" customSize={compact ? 70 : 85} animate={true} />
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-[#FFDE03] text-black border-2 border-black rounded-full px-2 py-0.5 text-[9px] font-black shadow-[2px_2px_0px_#000]">
                    💻 Coding Lab
                  </span>
                  <span className="bg-[#A78BFA] text-white border-2 border-black rounded-full px-2 py-0.5 text-[9px] font-black shadow-[2px_2px_0px_#000]">
                    🤖 Robotics Pit
                  </span>
                  <span className="bg-[#FF85A2] text-black border-2 border-black rounded-full px-2 py-0.5 text-[9px] font-black shadow-[2px_2px_0px_#000]">
                    ☕ Canteen
                  </span>
                </div>
              </div>
            )}

            {/* Reel 4: Mascot Celebration Dance */}
            {selectedReelId === 'mascot-party' && (
              <div className="flex flex-col items-center justify-center relative scale-85 sm:scale-95">
                {/* Disco Ball Glow */}
                <div className="absolute top-0 w-8 h-8 rounded-full bg-gradient-to-r from-yellow-300 via-pink-400 to-cyan-300 border-2 border-white shadow-[0_0_15px_#fff] animate-spin duration-3000" />

                <div className="flex items-end justify-center -space-x-3 mt-4 z-10">
                  <CartoonMascot id="bubu" mood="happy" customSize={compact ? 60 : 75} animate={true} />
                  <CartoonMascot id="shiba" mood="celebrating" customSize={compact ? 70 : 85} animate={true} />
                  <CartoonMascot id="tora" mood="celebrating" customSize={compact ? 85 : 100} animate={true} />
                  <CartoonMascot id="foxy" mood="excited" customSize={compact ? 70 : 85} animate={true} />
                  <CartoonMascot id="penta" mood="celebrating" customSize={compact ? 60 : 75} animate={true} />
                </div>
              </div>
            )}

            {/* Floating Live Reaction Particles */}
            {floatingEmojis.map((item) => (
              <div
                key={item.id}
                className="absolute text-2xl font-black pointer-events-none animate-bounce"
                style={{
                  left: `${item.left}%`,
                  bottom: '20px',
                  animation: 'floatUp 1.8s ease-out forwards',
                }}
              >
                {item.emoji}
              </div>
            ))}
          </div>

          {/* Comic Live Subtitle Caption Bar */}
          <div className="w-full bg-white/95 backdrop-blur-md border-2 border-black rounded-2xl p-2 shadow-[3px_3px_0px_#000] flex items-center gap-2 z-20">
            <div className="w-7 h-7 rounded-xl bg-[#FFDE03] border-2 border-black flex items-center justify-center shrink-0">
              <CartoonMascot id={currentCaption.mascot} mood="happy" customSize={22} animate={false} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-black leading-tight truncate sm:whitespace-normal">
                {currentCaption.text}
              </p>
            </div>
          </div>
        </div>

        {/* Video Scrubber Line */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/40 z-30">
          <div
            className="h-full bg-gradient-to-r from-[#FFDE03] via-[#FF85A2] to-[#38BDF8] transition-all duration-75"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Video Interactive Control Deck */}
      <div className="p-2 sm:p-3 bg-[#FFFBEB] border-t-3 border-black flex items-center justify-between gap-2">
        {/* Play/Pause & Reset */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-xl bg-[#FFDE03] hover:bg-[#FACC15] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            title={isPlaying ? 'Pause Reel' : 'Play Reel'}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
          </button>

          <button
            onClick={handleRestart}
            className="w-8 h-8 rounded-xl bg-white hover:bg-gray-100 border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            title="Replay from start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Reaction Emoji Tap Bar */}
        <div className="flex items-center gap-1 bg-white border-2 border-black rounded-xl px-2 py-1 shadow-[2px_2px_0px_#000]">
          <span className="text-[10px] font-black text-gray-500 mr-1 hidden sm:inline">
            React:
          </span>
          {['🔥', '🚀', '🐯', '❤️', '🎉', '🍕'].map((emoji) => (
            <button
              key={emoji}
              onClick={() => spawnReaction(emoji)}
              className="text-xs sm:text-sm hover:scale-125 active:scale-95 transition-transform cursor-pointer px-0.5"
              title={`React ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>

        {/* Sound Jingle Button */}
        <button
          onClick={() => {
            cartoonAudio.playVideoJingle();
          }}
          className="px-2.5 py-1 rounded-xl bg-[#FF85A2] hover:bg-[#F472B6] border-2 border-black text-black font-black text-xs shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Music className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Jingle</span>
        </button>
      </div>
    </div>
  );
};
