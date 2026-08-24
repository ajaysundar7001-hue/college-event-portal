import React, { useState } from 'react';
import { CampusEvent, EventCategory, MascotId } from '../types';
import { CartoonMascot } from './CartoonMascots';
import { cartoonAudio } from '../utils/audio';
import { X, Sparkles, PlusCircle } from 'lucide-react';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (newEvent: Partial<CampusEvent>) => void;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>('Technical');
  const [venue, setVenue] = useState('Main Auditorium');
  const [date, setDate] = useState('Sep 12, 2024');
  const [time, setTime] = useState('10:00 AM - 3:00 PM');
  const [organizerClub, setOrganizerClub] = useState('MSEC Student Guild');
  const [description, setDescription] = useState('');
  const [mascotHost, setMascotHost] = useState<MascotId>('tora');
  const [totalSlots, setTotalSlots] = useState(150);

  if (!isOpen) return null;

  const categories: EventCategory[] = [
    'Technical',
    'Cultural',
    'Coding & Hackathon',
    'Gaming',
    'Sports',
    'Workshops',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    cartoonAudio.playSuccess();
    onCreate({
      title,
      category,
      venue,
      date,
      time,
      organizerClub,
      description,
      mascotHost,
      totalSlots,
      registeredCount: 1,
      bannerColor: mascotHost === 'tora' ? '#FFDE03' : mascotHost === 'shiba' ? '#FDE047' : mascotHost === 'foxy' ? '#FB923C' : mascotHost === 'penta' ? '#00E5FF' : '#C4B5FD',
      accentColor: '#1A1A1A',
      entryFee: 'Free Campus Entry',
      perks: ['Certificate of Participation', 'Campus Karma Points', 'Snack Token'],
      tags: [category, 'New', 'MSEC'],
    });
    onClose();
  };

  return (
    <div 
      id="create-event-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="create-event-dialog"
        className="relative w-full max-w-lg bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[12px_12px_0px_#1A1A1A] my-auto animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#FFDE03] p-5 border-b-4 border-black flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
              <PlusCircle className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-black text-xl text-black font-['Fredoka']">
                Publish Campus Event 📢
              </h3>
              <p className="text-xs font-bold text-gray-700">
                A cartoon mascot will announce this to all students!
              </p>
            </div>
          </div>

          <button
            id="close-create-btn"
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="w-9 h-9 rounded-xl border-3 border-black bg-white hover:bg-red-100 flex items-center justify-center cursor-pointer shadow-[2px_2px_0px_#000]"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto bg-amber-50/20">
          <div>
            <label className="block text-xs font-black uppercase text-gray-700 mb-1">
              Event Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. AI HackSprint 2024 or Battle of Bands"
              className="w-full bg-white border-3 border-black rounded-2xl px-4 py-2.5 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03] shadow-[2px_2px_0px_#000]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full bg-white border-3 border-black rounded-2xl px-3 py-2.5 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03] shadow-[2px_2px_0px_#000]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">
                Total Capacity
              </label>
              <input
                type="number"
                min="10"
                max="1000"
                value={totalSlots}
                onChange={(e) => setTotalSlots(parseInt(e.target.value) || 50)}
                className="w-full bg-white border-3 border-black rounded-2xl px-4 py-2.5 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03] shadow-[2px_2px_0px_#000]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">
                Date
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. Friday, Sep 12"
                className="w-full bg-white border-3 border-black rounded-2xl px-3 py-2.5 text-sm font-bold text-black shadow-[2px_2px_0px_#000]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-700 mb-1">
                Venue
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Mech Lab 101"
                className="w-full bg-white border-3 border-black rounded-2xl px-3 py-2.5 text-sm font-bold text-black shadow-[2px_2px_0px_#000]"
              />
            </div>
          </div>

          {/* Select Host Mascot */}
          <div>
            <label className="block text-xs font-black uppercase text-gray-700 mb-1.5">
              Select Cartoon Mascot Announcer
            </label>
            <div className="grid grid-cols-5 gap-2">
              {(['tora', 'shiba', 'foxy', 'penta', 'bubu'] as MascotId[]).map((mId) => (
                <button
                  type="button"
                  key={mId}
                  onClick={() => {
                    cartoonAudio.playPop();
                    setMascotHost(mId);
                  }}
                  className={`p-2 rounded-2xl border-3 border-black flex flex-col items-center justify-center transition-all cursor-pointer ${
                    mascotHost === mId
                      ? 'bg-[#FFDE03] shadow-[3px_3px_0px_#000] scale-105'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <CartoonMascot id={mId} mood="happy" customSize={38} animate={false} />
                  <span className="text-[10px] font-black uppercase mt-1 text-black">
                    {mId}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-gray-700 mb-1">
              Event Description & Highlights *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What makes this event exciting? Mention schedule, cash prizes, and prerequisites..."
              className="w-full bg-white border-3 border-black rounded-2xl p-3 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03] shadow-[2px_2px_0px_#000]"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              id="submit-new-event-btn"
              type="submit"
              className="w-full py-3.5 px-4 rounded-2xl border-3 border-black bg-[#86EFAC] hover:bg-[#4ADE80] text-black font-black text-base shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 fill-black" />
              Publish Event & Alert Mascot 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
