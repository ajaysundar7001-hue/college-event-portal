import React, { useState, useEffect } from 'react';
import { 
  MascotId, 
  CampusEvent, 
  RegistrationTicket, 
  CampusAlert, 
  StudentProfile, 
  EventCategory 
} from './types';
import { 
  INITIAL_STUDENT_PROFILE, 
  INITIAL_CAMPUS_EVENTS, 
  INITIAL_ALERTS, 
  MASCOT_LIST 
} from './data/mockData';
import { CartoonMascot, MASCOTS_DATA } from './components/CartoonMascots';
import { MascotPopupModal, MascotPopupConfig } from './components/MascotPopupModal';
import { MascotFloatingToastContainer, FloatingToastItem } from './components/MascotFloatingToast';
import { EventDetailModal } from './components/EventDetailModal';
import { TicketPassModal } from './components/TicketPassModal';
import { AskMascotChat } from './components/AskMascotChat';
import { CreateEventModal } from './components/CreateEventModal';
import { CampusCanteenPerks } from './components/CampusCanteenPerks';
import { MobileAuthView } from './components/MobileAuthView';
import { CampusReelsModal } from './components/CampusReelsModal';
import { cartoonAudio } from './utils/audio';
import { 
  Calendar, 
  Ticket, 
  Bell, 
  Coffee, 
  User, 
  Search, 
  Sparkles, 
  Plus, 
  Heart, 
  MapPin, 
  Clock, 
  Volume2, 
  VolumeX, 
  Smartphone, 
  Maximize2, 
  MessageSquare, 
  Flame, 
  ChevronRight,
  Filter,
  CheckCircle2,
  ThumbsUp,
  Film
} from 'lucide-react';

type ScreenType = 'splash' | 'login' | 'main';
type MainTab = 'events' | 'tickets' | 'alerts' | 'canteen' | 'profile';

export default function App() {
  // Screen and tab state
  const [screen, setScreen] = useState<ScreenType>('splash');
  const [splashProgress, setSplashProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<MainTab>('events');

  // View mode: 'mobile-frame' or 'expanded'
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReelsModalOpen, setIsReelsModalOpen] = useState(false);

  // Core data states
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);
  const [events, setEvents] = useState<CampusEvent[]>(INITIAL_CAMPUS_EVENTS);
  const [alerts, setAlerts] = useState<CampusAlert[]>(INITIAL_ALERTS);
  const [tickets, setTickets] = useState<RegistrationTicket[]>([
    {
      id: 'TCK-9921',
      eventId: 'tech-blast-2024',
      eventTitle: 'Tech-Blast 2024',
      eventDate: 'Tomorrow, Aug 25 • 10:00 AM',
      eventVenue: 'Main Auditorium & Mech Block',
      studentId: 'MSEC-2024-8832',
      studentName: 'Ajay Sundar',
      seatNumber: 'AUD-A42',
      qrCodeSeed: 'MSEC-TECH-2024-Ajay',
      registrationTime: 'Aug 24, 08:30 AM',
      mascotStamp: 'tora',
    },
  ]);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Active modals and popups
  const [selectedEvent, setSelectedEvent] = useState<CampusEvent | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<RegistrationTicket | null>(null);
  const [isAskChatOpen, setIsAskChatOpen] = useState(false);
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false);

  // Mascot Popup Dialog (Big operations)
  const [popupConfig, setPopupConfig] = useState<MascotPopupConfig>({
    isOpen: false,
    mascotId: 'tora',
    title: '',
    message: '',
    onClose: () => setPopupConfig((prev) => ({ ...prev, isOpen: false })),
  });

  // Floating Toast Stack (Small actions & alerts)
  const [toasts, setToasts] = useState<FloatingToastItem[]>([]);

  const addToast = (toast: Omit<FloatingToastItem, 'id'>) => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 5);
    setToasts((prev) => [
      { ...toast, id },
      ...prev.slice(0, 3), // max 4 toasts
    ]);

    // auto dismiss after 5 seconds
    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  };

  // Toggle Sound
  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    cartoonAudio.setMuted(next);
    if (!next) cartoonAudio.playPop();
  };

  // 1. Splash screen animation
  useEffect(() => {
    if (screen === 'splash') {
      const interval = setInterval(() => {
        setSplashProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setScreen('login');
              cartoonAudio.playBoing();
            }, 300);
            return 100;
          }
          return prev + 4;
        });
      }, 45);

      return () => clearInterval(interval);
    }
  }, [screen]);

  // Periodic random cartoon alert toast to simulate active campus
  useEffect(() => {
    if (screen === 'main') {
      const timer = setTimeout(() => {
        addToast({
          mascotId: 'foxy',
          mood: 'alert',
          title: '⚡ Live Campus Alert!',
          message: 'Tech-Blast ideathon tracks just unlocked. Free pizza for all registered teams!',
          badge: 'Live',
          badgeColor: '#FF85A2',
        });
      }, 7000);

      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Handle User Login / Registration
  const handleCompleteAuth = (updatedStudent: StudentProfile, isNewRegistration: boolean) => {
    setStudent(updatedStudent);
    setScreen('main');

    if (isNewRegistration) {
      addToast({
        mascotId: updatedStudent.selectedMascot,
        mood: 'celebrating',
        title: '🎉 Welcome to MSEC Freshers Fest!',
        message: `You earned +100 Starter XP and your first Canteen Snack Token is available in Perks!`,
        badge: 'Freshers 2024',
        badgeColor: '#FF85A2',
      });
    } else {
      addToast({
        mascotId: updatedStudent.selectedMascot,
        mood: 'celebrating',
        title: `Welcome back, ${updatedStudent.name.split(' ')[0]}! 🚀`,
        message: `${MASCOTS_DATA[updatedStudent.selectedMascot].name} is ready with today's live campus events!`,
        badge: 'AY 2024-25',
        badgeColor: '#FFDE03',
      });
    }
  };

  // Trigger Event Click -> Cartoon availability check -> Open detail
  const handleEventCardClick = (event: CampusEvent) => {
    cartoonAudio.playBoing();
    
    // Multi-phase cartoon animation when opening event
    setSelectedEvent(event);

    addToast({
      mascotId: event.mascotHost,
      mood: 'excited',
      title: `Inspecting ${event.title}`,
      message: `${event.registeredCount}/${event.totalSlots} students registered so far!`,
      badge: event.category,
      badgeColor: event.bannerColor,
    });
  };

  // Register for event -> Full multi-step mascot popup!
  const handleRegisterEvent = (event: CampusEvent) => {
    if (selectedEvent) setSelectedEvent(null);

    // Multi-step animated mascot registration sequence
    setPopupConfig({
      isOpen: true,
      mascotId: 'shiba',
      mood: 'thinking',
      title: 'Validating Eligibility...',
      message: 'Shiba Detective is verifying your student registration ID and checking lab seat availability...',
      type: 'registration-flow',
      steps: [
        {
          mascotId: 'shiba',
          mood: 'thinking',
          title: '🔍 Shiba: Checking Seat Availability...',
          message: `Inspecting database records for ${event.title}... Verifying prerequisite details...`,
          durationMs: 1400,
        },
        {
          mascotId: 'foxy',
          mood: 'excited',
          title: '🦊 Foxy: Golden Slot Reserved!',
          message: `Slot #${event.registeredCount + 1} locked in for Ajay Sundar (${student.department})!`,
          durationMs: 1400,
        },
        {
          mascotId: 'tora',
          mood: 'celebrating',
          title: '🐯 Tora: Registration Completed! 🎉',
          message: `Woohoo! You are officially registered for ${event.title}! Your digital QR pass and seat badge have been added to "My Passes"!`,
        },
      ],
      confirmText: 'View Digital Pass 🎟️',
      secondaryText: 'Browse More Events',
      onConfirm: () => {
        // Open the ticket
        const createdTicket: RegistrationTicket = {
          id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
          eventId: event.id,
          eventTitle: event.title,
          eventDate: `${event.date} • ${event.time}`,
          eventVenue: event.venue,
          studentId: student.studentId,
          studentName: student.name,
          seatNumber: `GATE-${String.fromCharCode(65 + Math.floor(Math.random() * 4))}${Math.floor(10 + Math.random() * 40)}`,
          qrCodeSeed: `MSEC-${event.id}-${student.studentId}`,
          registrationTime: 'Just now',
          mascotStamp: event.mascotHost,
        };
        setTickets((prev) => [createdTicket, ...prev]);
        setSelectedTicket(createdTicket);
      },
      onSecondary: () => {
        setActiveTab('events');
      },
      onClose: () => {
        // Update event registered state
        setEvents((prev) =>
          prev.map((e) =>
            e.id === event.id
              ? { ...e, isRegistered: true, registeredCount: e.registeredCount + 1 }
              : e
          )
        );
        // Also add ticket to list
        const exists = tickets.some((t) => t.eventId === event.id);
        if (!exists) {
          const createdTicket: RegistrationTicket = {
            id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
            eventId: event.id,
            eventTitle: event.title,
            eventDate: `${event.date} • ${event.time}`,
            eventVenue: event.venue,
            studentId: student.studentId,
            studentName: student.name,
            seatNumber: `GATE-A${Math.floor(10 + Math.random() * 50)}`,
            qrCodeSeed: `MSEC-${event.id}-${student.studentId}`,
            registrationTime: 'Just now',
            mascotStamp: event.mascotHost,
          };
          setTickets((prev) => [createdTicket, ...prev]);
        }
        setPopupConfig((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  // Toggle Favorite
  const handleToggleFavorite = (eventId: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          const nextFav = !e.isFavorite;
          addToast({
            mascotId: e.mascotHost,
            mood: nextFav ? 'celebrating' : 'happy',
            title: nextFav ? 'Added to Saved Events! ❤️' : 'Removed from Saved',
            message: nextFav
              ? `${e.title} is now pinned to your favorites!`
              : `${e.title} was removed from your favorites.`,
            badgeColor: '#FF85A2',
          });
          return { ...e, isFavorite: nextFav };
        }
        return e;
      })
    );
  };

  // Like Campus Alert
  const handleLikeAlert = (alertId: string) => {
    cartoonAudio.playPop();
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id === alertId) {
          const nextLiked = !a.hasLiked;
          if (nextLiked) {
            addToast({
              mascotId: a.mascotId,
              mood: 'celebrating',
              title: `${MASCOTS_DATA[a.mascotId].name} gave you a high five! ✋`,
              message: `You supported this campus update!`,
              badgeColor: '#FFDE03',
            });
          }
          return {
            ...a,
            hasLiked: nextLiked,
            likes: nextLiked ? a.likes + 1 : a.likes - 1,
          };
        }
        return a;
      })
    );
  };

  // Create New Campus Event
  const handleCreateEvent = (newEventData: Partial<CampusEvent>) => {
    const newEvent: CampusEvent = {
      id: `custom-${Date.now()}`,
      title: newEventData.title || 'Campus Special Event',
      category: newEventData.category || 'Technical',
      date: newEventData.date || 'Soon',
      time: newEventData.time || 'TBA',
      venue: newEventData.venue || 'MSEC Main Hall',
      bannerColor: newEventData.bannerColor || '#FFDE03',
      accentColor: '#1A1A1A',
      organizerClub: newEventData.organizerClub || 'Student Guild',
      description: newEventData.description || '',
      perks: newEventData.perks || ['Participation Certificate'],
      totalSlots: newEventData.totalSlots || 100,
      registeredCount: 1,
      entryFee: 'Free',
      mascotHost: newEventData.mascotHost || 'tora',
      tags: newEventData.tags || ['New'],
    };

    setEvents((prev) => [newEvent, ...prev]);

    // Mascot announces new event
    setPopupConfig({
      isOpen: true,
      mascotId: newEvent.mascotHost,
      mood: 'celebrating',
      title: `⚡ New Event Alert Broadcasted!`,
      message: `${MASCOTS_DATA[newEvent.mascotHost].name} published "${newEvent.title}" to the student stream! Registrations are now live for all departments!`,
      type: 'celebration',
      confirmText: 'Check Event Card 🚀',
      onConfirm: () => {
        setSelectedEvent(newEvent);
      },
      onClose: () => setPopupConfig((prev) => ({ ...prev, isOpen: false })),
    });
  };

  // Filter events
  const filteredEvents = events.filter((ev) => {
    const matchesCategory = selectedCategory === 'All' || ev.category === selectedCategory;
    const matchesSearch =
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.organizerClub.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFav = onlyFavorites ? ev.isFavorite : true;
    return matchesCategory && matchesSearch && matchesFav;
  });

  const categories = ['All', 'Technical', 'Cultural', 'Coding & Hackathon', 'Gaming', 'Workshops'];

  /* =========================================================
     1. SPLASH SCREEN (matches prototype with rich cartoon art)
     ========================================================= */
  if (screen === 'splash') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border-5 border-black rounded-[40px] overflow-hidden shadow-[15px_15px_0px_rgba(0,0,0,0.15)] flex flex-col h-[740px]">
          {/* Header Visual */}
          <div className="h-3/5 bg-[#E0F2FE] border-b-5 border-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Sun & Clouds */}
            <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-[#FFDE03] border-3 border-black shadow-[3px_3px_0px_#000] animate-spin duration-8000"></div>
            
            {/* Mascots Group */}
            <div className="flex items-end justify-center -space-x-4 mb-2 z-10">
              <CartoonMascot id="shiba" mood="excited" customSize={90} animate={true} />
              <CartoonMascot id="tora" mood="celebrating" customSize={120} animate={true} />
              <CartoonMascot id="foxy" mood="happy" customSize={90} animate={true} />
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white border-3 border-black rounded-full px-4 py-1 text-xs font-black uppercase shadow-[3px_3px_0px_#000] z-10">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              MSEC Campus Portal 2024
            </div>
          </div>

          {/* Loading Area */}
          <div className="flex-1 p-8 flex flex-col justify-center text-center bg-white">
            <h2 className="text-2xl font-black text-black font-['Fredoka'] mb-2">
              Setting up your campus... 🐾
            </h2>
            <p className="text-xs font-bold text-gray-600 mb-6">
              Mascots are organizing today's fests, lab passes, and canteen rewards!
            </p>

            {/* Progress Bar */}
            <div className="w-full h-7 border-4 border-black rounded-full bg-white overflow-hidden p-1 shadow-[4px_4px_0px_#000] relative">
              <div
                id="splash-progress-bar"
                className="h-full bg-linear-to-r from-[#FFDE03] to-[#FF85A2] rounded-full transition-all duration-100"
                style={{ width: `${splashProgress}%` }}
              />
            </div>
            
            <div className="mt-3 text-xs font-mono font-black text-gray-700">
              Loading Mascots: {splashProgress}%
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     2. MOBILE LOGIN / REGISTRATION SCREEN WITH PLAYFUL VIDEOS
     ========================================================= */
  if (screen === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
        <MobileAuthView
          initialStudent={student}
          onCompleteAuth={handleCompleteAuth}
        />
      </div>
    );
  }

  /* =========================================================
     3. MAIN CAMPUS APP (Mobile phone shell or expanded view)
     ========================================================= */
  return (
    <div className="min-h-screen py-3 sm:py-6 px-2 sm:px-4 flex flex-col items-center">
      {/* Toast notifications */}
      <MascotFloatingToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Popups & Modals */}
      <MascotPopupModal {...popupConfig} />
      <CampusReelsModal
        isOpen={isReelsModalOpen}
        onClose={() => setIsReelsModalOpen(false)}
      />
      <EventDetailModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onRegister={handleRegisterEvent}
        onToggleFavorite={handleToggleFavorite}
        onViewTicket={(ev) => {
          setSelectedEvent(null);
          const t = tickets.find((tick) => tick.eventId === ev.id);
          if (t) setSelectedTicket(t);
        }}
      />
      <TicketPassModal
        ticket={selectedTicket}
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
      />
      <AskMascotChat
        isOpen={isAskChatOpen}
        onClose={() => setIsAskChatOpen(false)}
        defaultMascot={student.selectedMascot}
      />
      <CreateEventModal
        isOpen={isCreateEventOpen}
        onClose={() => setIsCreateEventOpen(false)}
        onCreate={handleCreateEvent}
      />

      {/* Top Global Action Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-3 px-1 sm:px-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-[#FFDE03] border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000]">
            <CartoonMascot id={student.selectedMascot} mood="happy" customSize={26} animate={false} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-black font-['Fredoka']">
              MSEC Cartoon Campus
            </h1>
            <p className="text-[11px] font-bold text-gray-600 hidden sm:block">
              Interactive mascot companion reacting to every campus action
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Watch Campus Reels Button */}
          <button
            id="open-campus-reels-btn"
            onClick={() => {
              cartoonAudio.playPop();
              setIsReelsModalOpen(true);
            }}
            className="py-1.5 sm:py-2 px-2.5 sm:px-3.5 rounded-xl border-3 border-black bg-[#FF85A2] hover:bg-[#F472B6] text-black font-black text-xs sm:text-sm shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Film className="w-4 h-4 text-black" />
            <span>Reels 🎬</span>
          </button>

          {/* Ask Mascot Button */}
          <button
            id="open-ask-mascot-btn"
            onClick={() => {
              cartoonAudio.playBoing();
              setIsAskChatOpen(true);
            }}
            className="py-1.5 sm:py-2 px-2.5 sm:px-3.5 rounded-xl border-3 border-black bg-[#FFDE03] hover:bg-[#FACC15] text-black font-black text-xs sm:text-sm shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Ask Mascot 💬</span>
            <span className="sm:hidden">Ask 💬</span>
          </button>

          {/* Audio toggle */}
          <button
            id="sound-toggle-btn"
            onClick={toggleMute}
            className={`w-9 h-9 rounded-xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer ${
              isMuted ? 'bg-gray-200 text-gray-500' : 'bg-[#86EFAC] text-black'
            }`}
            title={isMuted ? 'Unmute Cartoon Sounds' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 stroke-[2.5]" />}
          </button>

          {/* Responsive Layout Switcher */}
          <button
            id="view-mode-toggle-btn"
            onClick={() => {
              cartoonAudio.playPop();
              setIsMobileFrame(!isMobileFrame);
            }}
            className="w-9 h-9 rounded-xl border-3 border-black bg-white hover:bg-gray-100 text-black flex items-center justify-center shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            title={isMobileFrame ? 'Expand to Wide Dashboard' : 'Switch to Smartphone Frame View'}
          >
            {isMobileFrame ? <Maximize2 className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Application Container (Phone Frame or Wide Dashboard) */}
      <div
        className={`w-full transition-all duration-300 ${
          isMobileFrame
            ? 'max-w-[400px] h-[800px] bg-white border-5 border-black rounded-[44px] shadow-[18px_18px_0px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col relative'
            : 'max-w-4xl bg-white border-4 border-black rounded-3xl shadow-[10px_10px_0px_#1A1A1A] overflow-hidden flex flex-col min-h-[750px]'
        }`}
      >
        {/* App Top Bar */}
        <div className="bg-[#FFFBEB] border-b-4 border-black p-3.5 sm:p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => {
                cartoonAudio.playBoing();
                setPopupConfig({
                  isOpen: true,
                  mascotId: student.selectedMascot,
                  mood: 'wink',
                  title: `Hey, I'm ${MASCOTS_DATA[student.selectedMascot].name}! 🐾`,
                  message: MASCOTS_DATA[student.selectedMascot].desc,
                  type: 'info',
                  confirmText: 'Awesome Buddy! 👍',
                  onClose: () => setPopupConfig((prev) => ({ ...prev, isOpen: false })),
                });
              }}
              className="cursor-pointer"
              title="Click your mascot to talk!"
            >
              <CartoonMascot
                id={student.selectedMascot}
                mood="happy"
                customSize={48}
                animate={true}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-black font-['Fredoka'] leading-tight">
                  {student.name}
                </h2>
                <span className="bg-[#FFDE03] border-1.5 border-black rounded-full px-2 py-0.2 text-[10px] font-black">
                  {student.year}
                </span>
              </div>
              <p className="text-[11px] font-bold text-gray-600">
                {student.department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Campus XP Badge */}
            <div 
              onClick={() => setActiveTab('canteen')}
              className="bg-[#FF85A2] border-2 border-black rounded-xl px-2.5 py-1 flex items-center gap-1 shadow-[2px_2px_0px_#000] cursor-pointer hover:scale-105 transition-transform"
            >
              <Flame className="w-3.5 h-3.5 text-red-600 fill-red-600" />
              <span className="text-xs font-black text-black">{student.campusPoints} XP</span>
            </div>

            {/* Quick Post Event Button */}
            <button
              id="new-event-btn"
              onClick={() => {
                cartoonAudio.playPop();
                setIsCreateEventOpen(true);
              }}
              className="w-9 h-9 rounded-xl border-2 border-black bg-[#00E5FF] hover:bg-[#38BDF8] text-black font-black flex items-center justify-center shadow-[2px_2px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title="Publish Campus Alert / Event"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Live Ticker Alert Strip */}
        <div className="bg-black text-[#FFDE03] px-3 py-1.5 border-b-3 border-black text-xs font-black flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-2 truncate">
            <span className="animate-pulse">⚡ LIVE:</span>
            <span className="truncate text-white font-medium">
              Tech-Blast registrations closing tonight! 32 seats remaining at Lab 101.
            </span>
          </div>
          <button
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('alerts');
            }}
            className="text-[10px] font-black uppercase text-[#FFDE03] underline hover:text-white shrink-0 ml-2 cursor-pointer"
          >
            All Alerts 📢
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 bg-white">
          
          {/* TAB 1: EVENTS DISCOVERY */}
          {activeTab === 'events' && (
            <div className="space-y-4">
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 stroke-[3]" />
                  <input
                    id="search-events-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Tech-Blast, Cultural Fest, Coding..."
                    className="w-full bg-[#F8FAFC] border-3 border-black rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03] shadow-[2px_2px_0px_#000]"
                  />
                </div>

                <button
                  id="filter-favorites-btn"
                  onClick={() => {
                    cartoonAudio.playPop();
                    setOnlyFavorites(!onlyFavorites);
                  }}
                  className={`py-2.5 px-3 rounded-2xl border-3 border-black text-xs font-black flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#000] cursor-pointer transition-all ${
                    onlyFavorites ? 'bg-[#FF85A2] text-white' : 'bg-white text-black hover:bg-gray-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 stroke-[2.5] ${onlyFavorites ? 'fill-white' : ''}`} />
                  <span>Saved Only</span>
                </button>
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      cartoonAudio.playPop();
                      setSelectedCategory(cat);
                    }}
                    className={`px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#FFDE03] shadow-[2px_2px_0px_#000] scale-105'
                        : 'bg-white hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Events Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEvents.map((ev) => {
                  const slotsPercent = Math.min(100, Math.round((ev.registeredCount / ev.totalSlots) * 100));
                  const remaining = Math.max(0, ev.totalSlots - ev.registeredCount);

                  return (
                    <div
                      key={ev.id}
                      id={`event-card-${ev.id}`}
                      onClick={() => handleEventCardClick(ev)}
                      className="cartoon-card bg-white overflow-hidden cursor-pointer flex flex-col justify-between"
                    >
                      {/* Card Header with Banner Color */}
                      <div 
                        className="p-4 border-b-4 border-black relative"
                        style={{ backgroundColor: ev.bannerColor }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="bg-white border-2 border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide shadow-[1.5px_1.5px_0px_#000]">
                            {ev.category}
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavorite(ev.id);
                            }}
                            className="w-8 h-8 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] hover:scale-110 active:scale-95 transition-transform"
                          >
                            <Heart
                              className={`w-4 h-4 stroke-[2.5] ${
                                ev.isFavorite ? 'text-[#FF4D6D] fill-[#FF4D6D]' : 'text-gray-600'
                              }`}
                            />
                          </button>
                        </div>

                        <h3 className="text-xl font-black text-black font-['Fredoka'] mt-2 leading-tight">
                          {ev.title}
                        </h3>

                        <div className="text-xs font-bold text-gray-800 mt-1 flex items-center gap-1">
                          📍 {ev.venue}
                        </div>

                        {/* Host Mascot Icon */}
                        <div className="absolute right-3 bottom-1">
                          <CartoonMascot id={ev.mascotHost} mood="happy" customSize={46} animate={false} />
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                            <span className="flex items-center gap-1 font-extrabold text-black">
                              <Calendar className="w-3.5 h-3.5" /> {ev.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {ev.time}
                            </span>
                          </div>

                          {/* Slots Meter */}
                          <div>
                            <div className="flex justify-between text-[11px] font-black text-gray-700 mb-1">
                              <span>Spots Filled:</span>
                              <span className="text-amber-800">{remaining} slots left!</span>
                            </div>
                            <div className="w-full h-2.5 bg-gray-100 border-2 border-black rounded-full overflow-hidden">
                              <div
                                className="h-full bg-linear-to-r from-[#FFDE03] to-[#FF85A2]"
                                style={{ width: `${slotsPercent}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="pt-1">
                          {ev.isRegistered ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const tick = tickets.find((t) => t.eventId === ev.id);
                                if (tick) setSelectedTicket(tick);
                              }}
                              className="w-full py-2.5 px-3 rounded-xl border-2 border-black bg-[#86EFAC] hover:bg-[#4ADE80] text-black font-black text-xs shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                              Registered • View QR Pass 🎟️
                            </button>
                          ) : (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRegisterEvent(ev);
                              }}
                              className="w-full py-2.5 px-3 rounded-xl border-2 border-black bg-[#FFDE03] hover:bg-[#FACC15] text-black font-black text-xs shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                            >
                              <Sparkles className="w-3.5 h-3.5 fill-black" />
                              Register Now (Free) 🚀
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredEvents.length === 0 && (
                <div className="text-center py-12 bg-amber-50/50 border-3 border-dashed border-black/50 rounded-3xl p-6">
                  <CartoonMascot id="foxy" mood="thinking" size="lg" animate={true} />
                  <h3 className="text-xl font-black text-black font-['Fredoka'] mt-3">
                    No matching events found!
                  </h3>
                  <p className="text-xs font-bold text-gray-600 mt-1">
                    Try searching for another keyword or clear your category filter.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                      setOnlyFavorites(false);
                    }}
                    className="mt-4 py-2 px-4 bg-[#FFDE03] border-2 border-black rounded-xl text-xs font-black shadow-[2px_2px_0px_#000] cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY PASSES & TICKETS */}
          {activeTab === 'tickets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-black font-['Fredoka']">
                    My Registered Passes 🎟️
                  </h3>
                  <p className="text-xs font-bold text-gray-600">
                    Tap any pass to view your entry QR barcode & verified seat stamp!
                  </p>
                </div>
                <span className="bg-[#00E5FF] border-2 border-black rounded-full px-3 py-1 text-xs font-black">
                  {tickets.length} Active
                </span>
              </div>

              {tickets.length > 0 ? (
                <div className="space-y-3">
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      id={`ticket-item-${ticket.id}`}
                      onClick={() => {
                        cartoonAudio.playSuccess();
                        setSelectedTicket(ticket);
                      }}
                      className="cartoon-card bg-white p-4 cursor-pointer flex items-center justify-between gap-3 relative overflow-hidden"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-[#00E5FF] border-3 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]">
                          <Ticket className="w-7 h-7 text-black stroke-[2.5]" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-black text-gray-500 uppercase">
                            Pass ID: {ticket.id}
                          </span>
                          <h4 className="text-base font-black text-black font-['Fredoka']">
                            {ticket.eventTitle}
                          </h4>
                          <p className="text-xs font-bold text-gray-700">
                            {ticket.eventDate}
                          </p>
                          <span className="inline-block text-[10px] font-black bg-[#86EFAC] border-1.5 border-black rounded-full px-2 py-0.2 mt-1">
                            Seat: {ticket.seatNumber}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-center shrink-0">
                        <CartoonMascot id={ticket.mascotStamp} mood="celebrating" customSize={46} animate={false} />
                        <span className="text-[9px] font-black uppercase text-gray-600">Verified</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-amber-50/50 border-3 border-dashed border-black/50 rounded-3xl p-6">
                  <CartoonMascot id="shiba" mood="thinking" size="lg" animate={true} />
                  <h3 className="text-xl font-black text-black font-['Fredoka'] mt-3">
                    No tickets yet!
                  </h3>
                  <p className="text-xs font-bold text-gray-600 mt-1">
                    Head to the Events tab to register for symposiums and fests!
                  </p>
                  <button
                    onClick={() => setActiveTab('events')}
                    className="mt-4 py-2.5 px-4 bg-[#FFDE03] border-2 border-black rounded-xl text-xs font-black shadow-[2px_2px_0px_#000] cursor-pointer"
                  >
                    Browse Campus Events 🚀
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CAMPUS ALERTS & BULLETIN */}
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-black font-['Fredoka']">
                    Campus Live Alerts & Board 📢
                  </h3>
                  <p className="text-xs font-bold text-gray-600">
                    Official announcements, club notices, and lost & found updates.
                  </p>
                </div>

                <button
                  onClick={() => setIsCreateEventOpen(true)}
                  className="py-2 px-3 bg-[#FFDE03] hover:bg-[#FACC15] border-2 border-black rounded-xl text-xs font-black shadow-[2px_2px_0px_#000] flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" /> Post
                </button>
              </div>

              <div className="space-y-3">
                {alerts.map((alertItem) => (
                  <div
                    key={alertItem.id}
                    id={`alert-card-${alertItem.id}`}
                    className="cartoon-card bg-white p-4 flex items-start gap-3"
                  >
                    <div className="shrink-0 pt-0.5">
                      <CartoonMascot
                        id={alertItem.mascotId}
                        mood="alert"
                        customSize={50}
                        animate={false}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border-1.5 border-black ${
                            alertItem.category === 'Urgent'
                              ? 'bg-[#FF85A2] text-black'
                              : alertItem.category === 'Perk'
                              ? 'bg-[#86EFAC] text-black'
                              : 'bg-[#FFDE03] text-black'
                          }`}
                        >
                          {alertItem.category}
                        </span>
                        <span className="text-[10px] font-bold text-gray-500">
                          {alertItem.timeAgo}
                        </span>
                      </div>

                      <h4 className="font-black text-sm text-black font-['Fredoka'] mt-1 leading-snug">
                        {alertItem.title}
                      </h4>

                      <p className="text-xs text-gray-800 font-medium leading-relaxed mt-1">
                        {alertItem.content}
                      </p>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t-2 border-dashed border-gray-200">
                        <span className="text-[10px] font-bold text-gray-500">
                          Posted by {MASCOTS_DATA[alertItem.mascotId].name}
                        </span>

                        <button
                          onClick={() => handleLikeAlert(alertItem.id)}
                          className={`px-2.5 py-1 rounded-lg border-1.5 border-black text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all ${
                            alertItem.hasLiked
                              ? 'bg-[#FF85A2] text-white shadow-[1.5px_1.5px_0px_#000]'
                              : 'bg-gray-100 hover:bg-gray-200 text-black'
                          }`}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${alertItem.hasLiked ? 'fill-white' : ''}`} />
                          <span>{alertItem.likes}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CANTEEN & REWARD PERKS */}
          {activeTab === 'canteen' && (
            <CampusCanteenPerks
              profile={student}
              onUpdatePoints={(pts, streak) => {
                setStudent((prev) => ({ ...prev, campusPoints: pts, streakDays: streak }));
              }}
              onShowMascotPopup={(cfg) => {
                setPopupConfig({
                  isOpen: true,
                  mascotId: cfg.mascotId,
                  title: cfg.title,
                  message: cfg.message,
                  type: cfg.type || 'info',
                  confirmText: 'Great! 🚀',
                  onClose: () => setPopupConfig((prev) => ({ ...prev, isOpen: false })),
                });
              }}
            />
          )}

          {/* TAB 5: STUDENT PROFILE & BUDDY PICKER */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              {/* Digital Student ID Badge */}
              <div className="bg-[#00E5FF] border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000] relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1 bg-white border-2 border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase mb-2">
                      <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
                      MSEC Digital Student Card
                    </div>
                    <h3 className="text-2xl font-black text-black font-['Fredoka']">
                      {student.name}
                    </h3>
                    <p className="text-xs font-mono font-bold text-gray-900 mt-0.5">
                      {student.studentId}
                    </p>
                    <p className="text-xs font-bold text-gray-800 mt-1">
                      {student.department} • {student.year}
                    </p>
                  </div>

                  <div className="shrink-0 bg-white border-3 border-black rounded-2xl p-2 shadow-[3px_3px_0px_#000]">
                    <CartoonMascot id={student.selectedMascot} mood="celebrating" customSize={64} animate={true} />
                  </div>
                </div>
              </div>

              {/* Mascot Companion Switcher */}
              <div className="bg-white border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000]">
                <h3 className="text-lg font-black text-black font-['Fredoka'] mb-1">
                  Active Cartoon Companion
                </h3>
                <p className="text-xs font-bold text-gray-600 mb-4">
                  Select which mascot leads your notifications, checks passes, and answers campus queries!
                </p>

                <div className="space-y-2.5">
                  {MASCOT_LIST.map((mascot) => {
                    const isSelected = student.selectedMascot === mascot.id;

                    return (
                      <div
                        key={mascot.id}
                        id={`select-mascot-${mascot.id}`}
                        onClick={() => {
                          cartoonAudio.playBoing();
                          setStudent({ ...student, selectedMascot: mascot.id });
                          addToast({
                            mascotId: mascot.id,
                            mood: 'celebrating',
                            title: `${mascot.name} is now your buddy!`,
                            message: mascot.tagline,
                            badgeColor: mascot.avatarColor,
                          });
                        }}
                        className={`border-3 border-black rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#FFFBEB] shadow-[4px_4px_0px_#000] scale-[1.01]'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#000]"
                            style={{ backgroundColor: mascot.avatarColor }}
                          >
                            <CartoonMascot id={mascot.id} mood="happy" customSize={40} animate={false} />
                          </div>
                          <div>
                            <h4 className="font-black text-sm text-black">
                              {mascot.name}
                            </h4>
                            <p className="text-xs font-bold text-gray-600">
                              {mascot.role}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {isSelected ? (
                            <span className="bg-[#86EFAC] border-2 border-black rounded-full px-2.5 py-0.5 text-xs font-black text-black shadow-[1.5px_1.5px_0px_#000]">
                              Active Buddy ✨
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-gray-500 hover:text-black">
                              Switch ➔
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Neo-Brutalist Navigation Bar */}
        <div className="bg-white border-t-4 border-black px-2 py-2 flex items-center justify-around z-20">
          <button
            id="tab-events"
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('events');
            }}
            className={`py-1.5 px-3 rounded-2xl border-2 transition-all flex flex-col items-center cursor-pointer ${
              activeTab === 'events'
                ? 'bg-[#FFDE03] border-black shadow-[2px_2px_0px_#000] font-black'
                : 'border-transparent text-gray-600 hover:text-black font-bold'
            }`}
          >
            <Calendar className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[10px] mt-0.5">Events</span>
          </button>

          <button
            id="tab-tickets"
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('tickets');
            }}
            className={`py-1.5 px-3 rounded-2xl border-2 transition-all flex flex-col items-center cursor-pointer relative ${
              activeTab === 'tickets'
                ? 'bg-[#00E5FF] border-black shadow-[2px_2px_0px_#000] font-black'
                : 'border-transparent text-gray-600 hover:text-black font-bold'
            }`}
          >
            <Ticket className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[10px] mt-0.5">Passes</span>
            {tickets.length > 0 && (
              <span className="absolute -top-1 right-1 w-4 h-4 bg-[#EF4444] text-white border-1.5 border-black rounded-full text-[9px] font-black flex items-center justify-center">
                {tickets.length}
              </span>
            )}
          </button>

          <button
            id="tab-alerts"
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('alerts');
            }}
            className={`py-1.5 px-3 rounded-2xl border-2 transition-all flex flex-col items-center cursor-pointer relative ${
              activeTab === 'alerts'
                ? 'bg-[#FF85A2] border-black shadow-[2px_2px_0px_#000] font-black'
                : 'border-transparent text-gray-600 hover:text-black font-bold'
            }`}
          >
            <Bell className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[10px] mt-0.5">Alerts</span>
          </button>

          <button
            id="tab-canteen"
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('canteen');
            }}
            className={`py-1.5 px-3 rounded-2xl border-2 transition-all flex flex-col items-center cursor-pointer ${
              activeTab === 'canteen'
                ? 'bg-[#86EFAC] border-black shadow-[2px_2px_0px_#000] font-black'
                : 'border-transparent text-gray-600 hover:text-black font-bold'
            }`}
          >
            <Coffee className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[10px] mt-0.5">Perks</span>
          </button>

          <button
            id="tab-profile"
            onClick={() => {
              cartoonAudio.playPop();
              setActiveTab('profile');
            }}
            className={`py-1.5 px-3 rounded-2xl border-2 transition-all flex flex-col items-center cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#C4B5FD] border-black shadow-[2px_2px_0px_#000] font-black'
                : 'border-transparent text-gray-600 hover:text-black font-bold'
            }`}
          >
            <User className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[10px] mt-0.5">ID Card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
