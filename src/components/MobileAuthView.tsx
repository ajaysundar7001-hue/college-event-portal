import React, { useState } from 'react';
import { MascotId, StudentProfile } from '../types';
import { CartoonMascot, MASCOTS_DATA } from './CartoonMascots';
import { PlayfulCampusVideo } from './PlayfulCampusVideo';
import { AuthVideoCelebrationModal } from './AuthVideoCelebrationModal';
import { cartoonAudio } from '../utils/audio';
import { 
  Sparkles, 
  UserCheck, 
  UserPlus, 
  ArrowRight, 
  GraduationCap, 
  Building, 
  HeartHandshake, 
  Tv,
  CheckCircle2,
  Film
} from 'lucide-react';

interface MobileAuthViewProps {
  initialStudent: StudentProfile;
  onCompleteAuth: (student: StudentProfile, isNewRegistration: boolean) => void;
}

export const MobileAuthView: React.FC<MobileAuthViewProps> = ({
  initialStudent,
  onCompleteAuth,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // Login Form Fields
  const [loginName, setLoginName] = useState(initialStudent.name);
  const [loginId, setLoginId] = useState(initialStudent.studentId);
  const [loginMascot, setLoginMascot] = useState<MascotId>(initialStudent.selectedMascot);

  // Register Form Fields
  const [regName, setRegName] = useState('');
  const [regId, setRegId] = useState(`MSEC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [regDepartment, setRegDepartment] = useState('Computer Science & Eng (CSE)');
  const [regYear, setRegYear] = useState('1st Year (Freshers 2024)');
  const [regClub, setRegClub] = useState('Google Developer & Coding Club');
  const [regMascot, setRegMascot] = useState<MascotId>('tora');

  // Video Celebration Modal Trigger
  const [showCelebrationVideo, setShowCelebrationVideo] = useState(false);
  const [celebrationType, setCelebrationType] = useState<'login' | 'register'>('login');
  const [activeStudentPayload, setActiveStudentPayload] = useState<StudentProfile>(initialStudent);

  // Handle Login Submit
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    cartoonAudio.playSuccess();

    const studentPayload: StudentProfile = {
      ...initialStudent,
      name: loginName || 'Ajay Sundar',
      studentId: loginId || 'MSEC-2024-8832',
      selectedMascot: loginMascot,
    };

    setActiveStudentPayload(studentPayload);
    setCelebrationType('login');
    setShowCelebrationVideo(true);
  };

  // Handle Register Submit
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    cartoonAudio.playSuccess();

    const studentPayload: StudentProfile = {
      name: regName || 'New Student',
      studentId: regId || `MSEC-${new Date().getFullYear()}-0001`,
      department: regDepartment,
      year: regYear,
      campusPoints: 100, // Starter XP
      streakDays: 1,
      collectedStickers: ['starter-badge', 'mascot-cheer'],
      selectedMascot: regMascot,
    };

    setActiveStudentPayload(studentPayload);
    setCelebrationType('register');
    setShowCelebrationVideo(true);
  };

  const handleFinishCelebration = () => {
    setShowCelebrationVideo(false);
    onCompleteAuth(activeStudentPayload, celebrationType === 'register');
  };

  const departments = [
    'Computer Science & Eng (CSE)',
    'Information Technology (IT)',
    'AI & Data Science (AI-DS)',
    'Electronics & Communication (ECE)',
    'Mechanical Engineering (MECH)',
    'Electrical & Electronics (EEE)',
    'Biomedical Engineering (BME)',
  ];

  const years = [
    '1st Year (Freshers 2024)',
    '2nd Year (Sophomore)',
    '3rd Year (Junior)',
    '4th Year (Senior Finalist)',
  ];

  const clubs = [
    'Google Developer & Coding Club',
    'Robotics & AI Guild',
    'MSEC Cultural & Music Society',
    'Design & Anime Arts Club',
    'Esports & Gaming Guild',
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center p-2 sm:p-4">
      {/* Video Celebration Modal Popup */}
      <AuthVideoCelebrationModal
        isOpen={showCelebrationVideo}
        type={celebrationType}
        studentName={activeStudentPayload.name}
        studentId={activeStudentPayload.studentId}
        department={activeStudentPayload.department}
        mascotId={activeStudentPayload.selectedMascot}
        onEnterApp={handleFinishCelebration}
      />

      {/* Mobile Device Frame Container */}
      <div className="w-full max-w-sm bg-white border-5 border-black rounded-[40px] overflow-hidden shadow-[16px_16px_0px_rgba(0,0,0,0.18)] flex flex-col min-h-[760px] relative">
        
        {/* Mobile Phone Top Notch & Status Bar */}
        <div className="bg-[#1A1A1A] text-white px-5 pt-3 pb-2 flex items-center justify-between border-b-3 border-black select-none">
          <span className="text-xs font-black tracking-wider">9:41</span>
          <div className="w-20 h-4 bg-black rounded-full border border-gray-700 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]/60 animate-pulse" />
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold">
            <span>5G</span>
            <span>100% 🔋</span>
          </div>
        </div>

        {/* Brand Header */}
        <div className="bg-[#FFFBEB] p-4 border-b-4 border-black text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-2xl bg-[#FFDE03] border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_#000]">
              <CartoonMascot id={authMode === 'login' ? loginMascot : regMascot} mood="happy" customSize={26} animate={true} />
            </div>
            <h1 className="text-2xl font-black text-black font-['Fredoka']">
              MSEC Campus
            </h1>
          </div>
          <p className="text-xs font-bold text-gray-600">
            Playful student portal with reactive cartoon mascots
          </p>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 mt-3 bg-white p-1 rounded-2xl border-3 border-black shadow-[3px_3px_0px_#000]">
            <button
              id="auth-login-tab"
              onClick={() => {
                cartoonAudio.playPop();
                setAuthMode('login');
              }}
              className={`py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[#FFDE03] text-black border-2 border-black shadow-[2px_2px_0px_#000]'
                  : 'text-gray-500 hover:text-black border-2 border-transparent'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Student Log In</span>
            </button>

            <button
              id="auth-register-tab"
              onClick={() => {
                cartoonAudio.playPop();
                setAuthMode('register');
              }}
              className={`py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                authMode === 'register'
                  ? 'bg-[#FF85A2] text-black border-2 border-black shadow-[2px_2px_0px_#000]'
                  : 'text-gray-500 hover:text-black border-2 border-transparent'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>New Sign Up</span>
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FAFAF9]">
          
          {/* Playful Campus Video Reel Box */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-black text-black flex items-center gap-1">
                <Film className="w-3.5 h-3.5 text-red-500" />
                <span>{authMode === 'login' ? 'Campus Login Video Reel 🎬' : 'Freshers Orientation Video Reel 🎬'}</span>
              </span>
              <span className="text-[10px] bg-[#86EFAC] text-black font-black px-2 py-0.5 rounded-full border border-black">
                Tap to Play
              </span>
            </div>
            
            <PlayfulCampusVideo
              initialReelId={authMode === 'login' ? 'welcome-fest' : 'mascot-party'}
              compact={true}
              overlayBadge={authMode === 'login' ? 'Student Login' : 'Freshers 2024'}
            />
          </div>

          {/* 1. LOGIN FORM */}
          {authMode === 'login' && (
            <form onSubmit={handleLogin} className="bg-white border-4 border-black rounded-3xl p-4 shadow-[5px_5px_0px_#000] space-y-3">
              <div className="flex items-center justify-between border-b-2 border-gray-200 pb-2">
                <h2 className="text-base font-black text-[#5D4037] font-['Fredoka'] flex items-center gap-1.5">
                  <span>Student Sign In</span>
                </h2>
                <span className="text-[10px] bg-[#FFDE03] border border-black rounded-full px-2 py-0.5 font-black">
                  AY 2024-25
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="e.g. Ajay Sundar"
                  className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Student ID Number
                </label>
                <input
                  type="text"
                  required
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="e.g. MSEC-2024-8832"
                  className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-sm font-bold text-black font-mono focus:outline-none focus:ring-2 focus:ring-[#FFDE03]"
                />
              </div>

              {/* Companion Mascot Picker */}
              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Active Campus Mascot Buddy
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {(['tora', 'shiba', 'foxy', 'penta', 'bubu'] as MascotId[]).map((mId) => (
                    <button
                      type="button"
                      key={mId}
                      onClick={() => {
                        cartoonAudio.playPop();
                        setLoginMascot(mId);
                      }}
                      className={`p-1 rounded-xl border-2 border-black flex flex-col items-center justify-center cursor-pointer transition-all ${
                        loginMascot === mId
                          ? 'bg-[#FFDE03] scale-105 shadow-[2px_2px_0px_#000]'
                          : 'bg-white hover:bg-gray-100'
                      }`}
                    >
                      <CartoonMascot id={mId} mood="happy" customSize={30} animate={false} />
                      <span className="text-[9px] font-black uppercase text-black">
                        {mId}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="submit-login-btn"
                type="submit"
                className="w-full py-3.5 bg-[#FFDE03] hover:bg-[#FACC15] border-4 border-black rounded-2xl font-black text-sm shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                <span>Play Login Video & Enter</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </form>
          )}

          {/* 2. REGISTRATION FORM */}
          {authMode === 'register' && (
            <form onSubmit={handleRegister} className="bg-white border-4 border-black rounded-3xl p-4 shadow-[5px_5px_0px_#000] space-y-3">
              <div className="flex items-center justify-between border-b-2 border-gray-200 pb-2">
                <h2 className="text-base font-black text-[#5D4037] font-['Fredoka'] flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-pink-500" />
                  <span>Freshers Registration</span>
                </h2>
                <span className="text-[10px] bg-[#86EFAC] border border-black rounded-full px-2 py-0.5 font-black">
                  +100 XP Bonus
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Full Student Name
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                    Student ID
                  </label>
                  <input
                    type="text"
                    required
                    value={regId}
                    onChange={(e) => setRegId(e.target.value)}
                    className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-xs font-bold text-black font-mono focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                    Academic Year
                  </label>
                  <select
                    value={regYear}
                    onChange={(e) => setRegYear(e.target.value)}
                    className="w-full bg-gray-50 border-3 border-black rounded-xl px-2 py-2 text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Department / Branch
                </label>
                <select
                  value={regDepartment}
                  onChange={(e) => setRegDepartment(e.target.value)}
                  className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Campus Club of Choice
                </label>
                <select
                  value={regClub}
                  onChange={(e) => setRegClub(e.target.value)}
                  className="w-full bg-gray-50 border-3 border-black rounded-xl px-3 py-2 text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                >
                  {clubs.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Mascot Companion Selection */}
              <div>
                <label className="block text-[11px] font-black uppercase text-gray-700 mb-1">
                  Choose Your Mascot Buddy
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {(['tora', 'shiba', 'foxy', 'penta', 'bubu'] as MascotId[]).map((mId) => (
                    <button
                      type="button"
                      key={mId}
                      onClick={() => {
                        cartoonAudio.playPop();
                        setRegMascot(mId);
                      }}
                      className={`p-1 rounded-xl border-2 border-black flex flex-col items-center justify-center cursor-pointer transition-all ${
                        regMascot === mId
                          ? 'bg-[#FF85A2] scale-105 shadow-[2px_2px_0px_#000]'
                          : 'bg-white hover:bg-gray-100'
                      }`}
                    >
                      <CartoonMascot id={mId} mood="excited" customSize={30} animate={false} />
                      <span className="text-[9px] font-black uppercase text-black">
                        {mId}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Registration Button */}
              <button
                id="submit-register-btn"
                type="submit"
                className="w-full py-3.5 bg-[#FF85A2] hover:bg-[#F472B6] border-4 border-black rounded-2xl font-black text-sm shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                <span>Complete Registration & Celebrate 🎉</span>
                <Sparkles className="w-4 h-4 fill-white" />
              </button>
            </form>
          )}

          {/* Quick Demo Pre-fill Pill */}
          <div className="text-center pb-2">
            <button
              onClick={() => {
                cartoonAudio.playPop();
                if (authMode === 'login') {
                  setLoginName('Ajay Sundar');
                  setLoginId('MSEC-2024-8832');
                  setLoginMascot('tora');
                } else {
                  setRegName('Priya Sharma');
                  setRegDepartment('AI & Data Science (AI-DS)');
                  setRegMascot('foxy');
                }
              }}
              className="text-[11px] font-bold text-gray-500 underline hover:text-black cursor-pointer"
            >
              ⚡ Pre-fill Sample Student Data
            </button>
          </div>
        </div>

        {/* Bottom Bar Mascot Cheer */}
        <div className="bg-[#FFFBEB] p-2.5 border-t-3 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CartoonMascot id={authMode === 'login' ? loginMascot : regMascot} mood="wink" customSize={34} animate={true} />
            <span className="text-[11px] font-bold text-gray-700">
              {authMode === 'login' ? 'Ready to explore 45+ campus fests?' : 'Join MSEC & unlock free canteen perks!'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
