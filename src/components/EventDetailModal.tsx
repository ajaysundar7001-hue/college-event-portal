import React, { useState } from 'react';
import { CampusEvent, MascotId } from '../types';
import { CartoonMascot } from './CartoonMascots';
import { PlayfulCampusVideo } from './PlayfulCampusVideo';
import { cartoonAudio } from '../utils/audio';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Award, 
  Heart, 
  Share2, 
  X, 
  CheckCircle, 
  Sparkles,
  Ticket,
  Film
} from 'lucide-react';

interface EventDetailModalProps {
  event: CampusEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onRegister: (event: CampusEvent) => void;
  onToggleFavorite: (eventId: string) => void;
  onViewTicket: (event: CampusEvent) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  isOpen,
  onClose,
  onRegister,
  onToggleFavorite,
  onViewTicket,
}) => {
  const [showVideoReel, setShowVideoReel] = useState(false);

  if (!isOpen || !event) return null;

  const slotsPercentage = Math.min(100, Math.round((event.registeredCount / event.totalSlots) * 100));
  const remainingSlots = Math.max(0, event.totalSlots - event.registeredCount);

  return (
    <div 
      id="event-detail-overlay"
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="event-detail-dialog"
        className="relative w-full max-w-lg bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[10px_10px_0px_#1A1A1A] my-auto animate-in zoom-in-95 duration-200"
      >
        {/* Header Banner */}
        <div 
          className="relative p-5 sm:p-6 border-b-4 border-black text-black"
          style={{ backgroundColor: event.bannerColor }}
        >
          {/* Close button */}
          <button
            id="event-detail-close-btn"
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="absolute top-4 right-4 w-9 h-9 rounded-xl border-3 border-black bg-white hover:bg-red-100 text-black font-black flex items-center justify-center shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer z-10"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>

          {/* Category Tag & Video Toggle */}
          <div className="flex items-center gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_#000]">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {event.category}
            </div>

            <button
              onClick={() => {
                cartoonAudio.playPop();
                setShowVideoReel(!showVideoReel);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] hover:bg-black text-[#FFDE03] border-2 border-white rounded-full text-xs font-black tracking-wider shadow-[2px_2px_0px_#000] cursor-pointer"
            >
              <Film className="w-3.5 h-3.5 text-red-400" />
              <span>{showVideoReel ? 'Hide Video' : '🎬 Fest Video Reel'}</span>
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-black font-['Fredoka'] mt-1">
            {event.title}
          </h2>

          <p className="text-xs sm:text-sm font-bold text-gray-800 mt-1 flex items-center gap-1">
            Organized by: <span className="underline decoration-black">{event.organizerClub}</span>
          </p>

          {/* Floating Mascot in Banner */}
          <div className="absolute right-4 bottom-2 hidden sm:block">
            <CartoonMascot
              id={event.mascotHost}
              mood="excited"
              customSize={75}
              animate={true}
              withSpeechBubble={event.isRegistered ? "You're in! 🎉" : "Join us! 🔥"}
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Optional Playful Video Reel in Event Detail */}
          {showVideoReel && (
            <div className="animate-in zoom-in-95 duration-200">
              <PlayfulCampusVideo
                initialReelId={event.category === 'Technical' || event.category === 'Coding & Hackathon' ? 'campus-tour' : 'welcome-fest'}
                compact={true}
                overlayBadge={event.title}
              />
            </div>
          )}

          {/* Key Quick Info Badges */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-[#F8FAFC] border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFDE03] border-2 border-black flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-black" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase text-gray-500">Date</div>
                <div className="text-xs sm:text-sm font-black text-black truncate">{event.date}</div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#00E5FF] border-2 border-black flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-black" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase text-gray-500">Time</div>
                <div className="text-xs sm:text-sm font-black text-black truncate">{event.time}</div>
              </div>
            </div>

            <div className="col-span-2 bg-[#F8FAFC] border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000] flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FF85A2] border-2 border-black flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-black" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase text-gray-500">Venue</div>
                <div className="text-xs sm:text-sm font-black text-black">{event.venue}</div>
              </div>
            </div>
          </div>

          {/* Slots meter */}
          <div className="bg-[#FFFBEB] border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_#000]">
            <div className="flex justify-between items-center mb-1.5 font-bold text-xs sm:text-sm text-black">
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4" /> Capacity & Availability
              </span>
              <span className="font-black">
                {event.registeredCount} / {event.totalSlots} filled ({remainingSlots} left!)
              </span>
            </div>

            <div className="w-full h-4 bg-white border-2 border-black rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-linear-to-r from-[#FFDE03] to-[#FF85A2] rounded-full transition-all duration-500"
                style={{ width: `${slotsPercentage}%` }}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-wider text-gray-700 mb-1">
              About The Event
            </h4>
            <p className="text-sm text-gray-800 font-medium leading-relaxed bg-[#F1F5F9] border-2 border-black/80 rounded-2xl p-3.5">
              {event.description}
            </p>
          </div>

          {/* Perks & Rewards */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-wider text-gray-700 mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" /> Participant Perks & Benefits
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {event.perks.map((perk, idx) => (
                <div 
                  key={idx}
                  className="bg-white border-2 border-black rounded-xl p-2.5 flex items-center gap-2 shadow-[2px_2px_0px_#000]"
                >
                  <div className="w-5 h-5 rounded-full bg-[#86EFAC] border-1.5 border-black flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 text-black stroke-[3]" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t-4 border-black flex items-center gap-3">
          <button
            id={`toggle-fav-${event.id}`}
            onClick={() => {
              cartoonAudio.playPop();
              onToggleFavorite(event.id);
            }}
            className={`w-12 h-12 rounded-2xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer ${
              event.isFavorite ? 'bg-[#FF85A2] text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            title="Save to favorites"
          >
            <Heart className={`w-6 h-6 stroke-[2.5] ${event.isFavorite ? 'fill-white' : ''}`} />
          </button>

          {event.isRegistered ? (
            <button
              id={`view-ticket-${event.id}`}
              onClick={() => {
                cartoonAudio.playSuccess();
                onViewTicket(event);
              }}
              className="flex-1 py-3.5 px-4 rounded-2xl border-3 border-black bg-[#86EFAC] hover:bg-[#4ADE80] text-black font-black text-sm sm:text-base shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Ticket className="w-5 h-5 stroke-[2.5]" />
              View Digital Pass & QR 🎟️
            </button>
          ) : (
            <button
              id={`register-now-${event.id}`}
              onClick={() => {
                onRegister(event);
              }}
              className="flex-1 py-3.5 px-4 rounded-2xl border-3 border-black bg-[#FFDE03] hover:bg-[#FACC15] text-black font-black text-sm sm:text-base shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-black fill-black" />
              Register Now (Free) 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
