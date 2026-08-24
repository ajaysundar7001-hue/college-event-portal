import React, { useState } from 'react';
import { MascotId } from '../types';
import { CartoonMascot, MASCOTS_DATA } from './CartoonMascots';
import { CAMPUS_FAQ_BOT } from '../data/mockData';
import { cartoonAudio } from '../utils/audio';
import { Send, Sparkles, MessageCircle, RefreshCw, X } from 'lucide-react';

interface AskMascotChatProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMascot?: MascotId;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'mascot';
  mascotId?: MascotId;
  text: string;
  time: string;
}

export const AskMascotChat: React.FC<AskMascotChatProps> = ({
  isOpen,
  onClose,
  defaultMascot = 'tora',
}) => {
  const [selectedMascot, setSelectedMascot] = useState<MascotId>(defaultMascot);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'mascot',
      mascotId: 'tora',
      text: 'Hey there Ajay! 🐯 Need campus guidance, event alerts, or canteen secret menu? Ask me anything!',
      time: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const quickQuestions = [
    '📶 What is campus Wi-Fi info?',
    '🥪 What is today canteen special?',
    '📚 Central library opening hours?',
    '🎟️ How to register for Tech-Blast?',
    '🚌 What time do college buses depart?',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    cartoonAudio.playPop();

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // Mascot responds with smart logic!
    setTimeout(() => {
      cartoonAudio.playBoing();
      setIsTyping(false);

      const lower = text.toLowerCase();
      const matchedFaq = CAMPUS_FAQ_BOT.find((faq) =>
        faq.keywords.some((k) => lower.includes(k))
      );

      let replyText = '';
      let respondingMascot = selectedMascot;

      if (matchedFaq) {
        replyText = matchedFaq.answer;
        respondingMascot = matchedFaq.mascotId;
      } else if (lower.includes('event') || lower.includes('fest') || lower.includes('register')) {
        replyText = `🎉 Head over to the Events Tab! You can register for Tech-Blast 2024, Cultural Fest Dhwani, or Coding Carnival in 1-tap! Shiba & I will verify your digital pass!`;
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        replyText = `Yo! 🐯 Have you claimed today's campus streak? Check the perks tab for bonus XP!`;
      } else {
        replyText = `Got it! I logged your campus query: "${text}". If you need immediate spot coordination, meet our student reps at Mech Block Lab 101! 🚀`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'mascot',
          mascotId: respondingMascot,
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 800);
  };

  return (
    <div 
      id="ask-mascot-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="ask-mascot-dialog"
        className="relative w-full max-w-lg bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[12px_12px_0px_#1A1A1A] flex flex-col h-[620px] max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#FFDE03] border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white border-2 border-black rounded-2xl flex items-center justify-center shadow-[2px_2px_0px_#000]">
              <CartoonMascot id={selectedMascot} mood="happy" customSize={36} animate={false} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-black text-lg text-black font-['Fredoka']">
                  Ask Campus Mascot
                </h3>
                <span className="bg-emerald-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full border-1.5 border-black">
                  ONLINE
                </span>
              </div>
              <p className="text-xs font-bold text-gray-700">
                {MASCOTS_DATA[selectedMascot].title}
              </p>
            </div>
          </div>

          <button
            id="close-chat-btn"
            onClick={() => {
              cartoonAudio.playPop();
              onClose();
            }}
            className="w-9 h-9 rounded-xl border-3 border-black bg-white hover:bg-red-100 flex items-center justify-center cursor-pointer shadow-[2px_2px_0px_#000]"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Mascot Selector Tabs */}
        <div className="bg-[#FFFBEB] px-3 py-2 border-b-3 border-black flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-black text-black shrink-0">Switch Buddy:</span>
          {(['tora', 'shiba', 'foxy', 'penta', 'bubu'] as MascotId[]).map((mId) => (
            <button
              key={mId}
              onClick={() => {
                cartoonAudio.playPop();
                setSelectedMascot(mId);
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                selectedMascot === mId
                  ? 'bg-black text-white shadow-[2px_2px_0px_#FFDE03]'
                  : 'bg-white text-black hover:bg-amber-100'
              }`}
            >
              <span>{mId === 'tora' ? '🐯' : mId === 'shiba' ? '🐶' : mId === 'foxy' ? '🦊' : mId === 'penta' ? '🐧' : '🐻'}</span>
              <span className="capitalize">{mId}</span>
            </button>
          ))}
        </div>

        {/* Chat Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'mascot' && msg.mascotId && (
                <div className="shrink-0 pt-1">
                  <CartoonMascot id={msg.mascotId} mood="happy" customSize={40} animate={false} />
                </div>
              )}

              <div
                className={`max-w-[78%] p-3.5 rounded-2xl border-3 border-black shadow-[3px_3px_0px_#000] ${
                  msg.sender === 'user'
                    ? 'bg-[#00E5FF] text-black font-semibold text-sm rounded-tr-none'
                    : 'bg-white text-gray-900 font-medium text-sm rounded-tl-none'
                }`}
              >
                {msg.sender === 'mascot' && (
                  <div className="text-[10px] font-black uppercase text-amber-800 mb-1">
                    {msg.mascotId ? MASCOTS_DATA[msg.mascotId].name : 'Campus Mascot'}
                  </div>
                )}
                <p className="leading-relaxed">{msg.text}</p>
                <div className="text-[9px] font-bold text-gray-500 text-right mt-1">
                  {msg.time}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2">
              <CartoonMascot id={selectedMascot} mood="thinking" customSize={36} animate={true} />
              <div className="bg-white border-3 border-black rounded-2xl px-4 py-2 shadow-[3px_3px_0px_#000] flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.4s]"></div>
                <span className="text-xs font-black text-gray-600 ml-1">Mascot thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Question Suggestions */}
        <div className="bg-white border-t-3 border-black p-2 overflow-x-auto flex gap-1.5">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-xs font-bold whitespace-nowrap bg-amber-50 hover:bg-[#FFDE03] border-2 border-black rounded-xl px-2.5 py-1 text-black cursor-pointer shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-3 bg-[#F1F5F9] border-t-3 border-black flex items-center gap-2">
          <input
            id="ask-mascot-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={`Ask ${MASCOTS_DATA[selectedMascot].name} anything about campus...`}
            className="flex-1 bg-white border-3 border-black rounded-2xl px-4 py-2.5 text-sm font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#FFDE03]"
          />

          <button
            id="send-mascot-msg-btn"
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            className="w-12 h-11 bg-[#FFDE03] hover:bg-[#FACC15] disabled:opacity-50 border-3 border-black rounded-2xl flex items-center justify-center text-black font-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
          >
            <Send className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
