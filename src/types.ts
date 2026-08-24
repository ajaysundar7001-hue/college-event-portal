export type MascotId = 'tora' | 'shiba' | 'foxy' | 'penta' | 'bubu';

export type MascotMood = 
  | 'happy' 
  | 'excited' 
  | 'celebrating' 
  | 'thinking' 
  | 'alert' 
  | 'proud' 
  | 'curious' 
  | 'wink';

export interface MascotCharacter {
  id: MascotId;
  name: string;
  role: string;
  tagline: string;
  avatarColor: string;
  secondaryColor: string;
  personality: string;
}

export interface MascotMessage {
  id: string;
  mascotId: MascotId;
  mood: MascotMood;
  title: string;
  message: string;
  actionType?: 'alert' | 'success' | 'info' | 'celebration' | 'reminder';
  actionButtonText?: string;
  onAction?: () => void;
  timestamp: number;
}

export type EventCategory = 'Technical' | 'Cultural' | 'Coding & Hackathon' | 'Gaming' | 'Sports' | 'Workshops';

export interface CampusEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  bannerColor: string;
  accentColor: string;
  organizerClub: string;
  description: string;
  perks: string[];
  totalSlots: number;
  registeredCount: number;
  entryFee: string;
  isRegistered?: boolean;
  isFavorite?: boolean;
  mascotHost: MascotId;
  tags: string[];
}

export interface RegistrationTicket {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  studentId: string;
  studentName: string;
  seatNumber: string;
  qrCodeSeed: string;
  registrationTime: string;
  mascotStamp: MascotId;
}

export interface StudentProfile {
  studentId: string;
  name: string;
  department: string;
  year: string;
  campusPoints: number;
  streakDays: number;
  collectedStickers: string[];
  selectedMascot: MascotId;
}

export interface CampusAlert {
  id: string;
  title: string;
  content: string;
  mascotId: MascotId;
  category: 'Urgent' | 'Event Alert' | 'Notice' | 'Perk';
  timeAgo: string;
  likes: number;
  hasLiked?: boolean;
}
