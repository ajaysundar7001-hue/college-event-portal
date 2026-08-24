import React from 'react';
import { RegistrationTicket } from '../types';
import { CartoonMascot } from './CartoonMascots';
import { cartoonAudio } from '../utils/audio';
import { X, QrCode, Sparkles, CheckCheck, Share2, Download, MapPin, Calendar } from 'lucide-react';

interface TicketPassModalProps {
  ticket: RegistrationTicket | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TicketPassModal: React.FC<TicketPassModalProps> = ({
  ticket,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !ticket) return null;

  return (
    <div 
      id="ticket-pass-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="ticket-pass-card"
        className="relative w-full max-w-sm bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[12px_12px_0px_#1A1A1A] animate-in zoom-in-95 duration-200"
      >
        {/* Top Header */}
        <div className="bg-[#00E5FF] p-5 border-b-4 border-black text-black relative">
          <button
            id="ticket-modal-close"
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="absolute top-4 right-4 w-8 h-8 rounded-xl border-3 border-black bg-white hover:bg-red-100 flex items-center justify-center cursor-pointer shadow-[2px_2px_0px_#000]"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>

          <div className="inline-flex items-center gap-1 bg-white border-2 border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[2px_2px_0px_#000] mb-2">
            <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
            Official Campus Pass
          </div>

          <h3 className="text-xl font-black font-['Fredoka'] leading-tight">
            {ticket.eventTitle}
          </h3>
          <p className="text-xs font-bold text-gray-800 mt-1">
            Pass ID: <span className="font-mono">{ticket.id}</span>
          </p>
        </div>

        {/* Ticket Perforation Notch effect */}
        <div className="relative flex items-center justify-between px-2 -my-3 z-10">
          <div className="w-6 h-6 rounded-full bg-black border-r-3 border-black -ml-5"></div>
          <div className="flex-1 border-t-3 border-dashed border-black/40 mx-2"></div>
          <div className="w-6 h-6 rounded-full bg-black border-l-3 border-black -mr-5"></div>
        </div>

        {/* Ticket Center Body */}
        <div className="p-5 space-y-4 bg-amber-50/50">
          <div className="flex items-center justify-between bg-white border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000]">
            <div>
              <div className="text-[10px] font-black uppercase text-gray-500">Student Name</div>
              <div className="text-sm font-black text-black">{ticket.studentName}</div>
              <div className="text-xs font-mono font-bold text-gray-600">{ticket.studentId}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-black uppercase text-gray-500">Seat / Gate</div>
              <div className="text-lg font-black text-[#EF4444] font-mono">{ticket.seatNumber}</div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-bold text-gray-800 bg-white border-2 border-black rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-600" />
              <span>{ticket.eventDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-pink-600" />
              <span>{ticket.eventVenue}</span>
            </div>
          </div>

          {/* QR Code & Mascot Seal */}
          <div className="flex items-center justify-between gap-3 bg-white border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_#000]">
            <div className="flex flex-col items-center">
              {/* Stylized QR Box */}
              <div className="w-24 h-24 bg-white border-2 border-black rounded-xl p-1.5 flex flex-col items-center justify-center relative">
                <QrCode className="w-full h-full text-black" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 bg-[#FFDE03] border-2 border-black rounded-md flex items-center justify-center text-[10px] font-black">
                    MSEC
                  </div>
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold text-gray-500 mt-1">Scan at Gate Entry</span>
            </div>

            <div className="flex-1 flex flex-col items-center text-center">
              <div className="relative">
                <CartoonMascot
                  id={ticket.mascotStamp}
                  mood="celebrating"
                  customSize={70}
                  animate={false}
                />
                <div className="absolute -bottom-1 -right-1 bg-[#86EFAC] border-2 border-black rounded-full p-0.5">
                  <CheckCheck className="w-4 h-4 text-black stroke-[3]" />
                </div>
              </div>
              <span className="text-[10px] font-black text-black mt-1 uppercase">
                Verified by {ticket.mascotStamp.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Barcode Strip */}
          <div className="bg-white border-2 border-black rounded-xl p-2 flex flex-col items-center">
            <div className="flex justify-between w-full h-8 gap-0.5 px-2">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-full ${i % 3 === 0 ? 'w-1 bg-black' : i % 2 === 0 ? 'w-0.5 bg-black' : 'w-1.5 bg-black'}`}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-black mt-1">
              *MSEC-{ticket.id.toUpperCase()}*
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-gray-100 border-t-3 border-black flex gap-2">
          <button
            onClick={() => {
              cartoonAudio.playSuccess();
              alert(`🎟️ Pass saved to your student wallet! Entry Seat: ${ticket.seatNumber}`);
            }}
            className="flex-1 py-2.5 rounded-xl border-2 border-black bg-[#FFDE03] hover:bg-[#FACC15] text-black font-black text-xs shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Save Pass
          </button>
          <button
            onClick={() => {
              cartoonAudio.playPop();
              alert('📲 Share link copied! Send to your campus study buddies!');
            }}
            className="py-2.5 px-4 rounded-xl border-2 border-black bg-white hover:bg-gray-100 text-black font-black text-xs shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>
    </div>
  );
};
