import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CartoonMascot, MASCOTS_DATA } from './CartoonMascots';
import { CANTEEN_SNACK_ITEMS } from '../data/mockData';
import { StudentProfile, MascotId } from '../types';
import { cartoonAudio } from '../utils/audio';
import { Coffee, Flame, Sparkles, Gift, Check, Award, ChevronRight } from 'lucide-react';

interface CampusCanteenPerksProps {
  profile: StudentProfile;
  onUpdatePoints: (newPoints: number, streakDays: number) => void;
  onShowMascotPopup: (config: {
    mascotId: MascotId;
    title: string;
    message: string;
    type?: 'success' | 'alert' | 'info' | 'canteen';
  }) => void;
}

export const CampusCanteenPerks: React.FC<CampusCanteenPerksProps> = ({
  profile,
  onUpdatePoints,
  onShowMascotPopup,
}) => {
  const [hasClaimedDailyStreak, setHasClaimedDailyStreak] = useState(false);
  const [redeemedTokens, setRedeemedTokens] = useState<string[]>([]);

  const handleClaimDaily = () => {
    if (hasClaimedDailyStreak) return;
    cartoonAudio.playSuccess();
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
      // ignore
    }
    setHasClaimedDailyStreak(true);
    const addedPoints = 50;
    onUpdatePoints(profile.campusPoints + addedPoints, profile.streakDays + 1);

    onShowMascotPopup({
      mascotId: 'tora',
      title: '🔥 Daily Streak Leveled Up! (+50 XP)',
      message: `Tora celebrated your ${profile.streakDays + 1}-day campus login streak! You collected +50 Campus Karma points!`,
      type: 'success',
    });
  };

  const handleRedeemSnack = (snack: typeof CANTEEN_SNACK_ITEMS[0]) => {
    if (profile.campusPoints < snack.points) {
      cartoonAudio.playAlert();
      onShowMascotPopup({
        mascotId: 'penta',
        title: '⚠️ Insufficient Campus XP!',
        message: `Penta says you need ${snack.points} Karma points for this ${snack.name}. Complete a campus event or claim daily check-in!`,
        type: 'alert',
      });
      return;
    }

    cartoonAudio.playSuccess();
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }

    setRedeemedTokens((prev) => [...prev, snack.id]);
    onUpdatePoints(profile.campusPoints - snack.points, profile.streakDays);

    onShowMascotPopup({
      mascotId: snack.mascot,
      title: `🍔 Token Generated: ${snack.name}!`,
      message: `Penta & the canteen chef printed your digital food token! Show token #${Math.floor(1000 + Math.random() * 9000)} at Canteen Counter 1 to pick up your order!`,
      type: 'canteen',
    });
  };

  return (
    <div className="space-y-5 pb-6">
      {/* Daily Streak & XP Card */}
      <div className="bg-[#FFFBEB] border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000] relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#FFDE03] border-2 border-black rounded-full px-3 py-0.5 text-xs font-black uppercase mb-1 shadow-[2px_2px_0px_#000]">
              <Flame className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              {profile.streakDays}-Day Streak
            </div>
            <h3 className="text-2xl font-black text-black font-['Fredoka']">
              Campus Karma Points
            </h3>
            <p className="text-xs font-bold text-gray-700 mt-0.5">
              Available Balance: <span className="text-amber-700 text-lg font-black">{profile.campusPoints} XP</span>
            </p>
          </div>

          <div className="shrink-0">
            <CartoonMascot
              id={hasClaimedDailyStreak ? 'tora' : 'penta'}
              mood={hasClaimedDailyStreak ? 'celebrating' : 'happy'}
              customSize={80}
              animate={true}
            />
          </div>
        </div>

        {/* Claim daily button */}
        <div className="mt-4">
          <button
            id="claim-streak-btn"
            onClick={handleClaimDaily}
            disabled={hasClaimedDailyStreak}
            className={`w-full py-3 px-4 rounded-2xl border-3 border-black font-black text-sm shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer ${
              hasClaimedDailyStreak
                ? 'bg-gray-200 text-gray-600 border-gray-400 cursor-not-allowed shadow-none'
                : 'bg-[#FF85A2] hover:bg-[#FF6B8B] text-black'
            }`}
          >
            {hasClaimedDailyStreak ? (
              <>
                <Check className="w-5 h-5 stroke-[3]" />
                Daily Streak Claimed for Today!
              </>
            ) : (
              <>
                <Gift className="w-5 h-5" />
                Claim Today's +50 XP Reward 🎁
              </>
            )}
          </button>
        </div>
      </div>

      {/* Canteen Perk Vouchers */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-black text-lg text-black font-['Fredoka'] flex items-center gap-2">
            <Coffee className="w-5 h-5 text-amber-700" /> Canteen & Cafe Token Counter
          </h3>
          <span className="text-xs font-bold text-gray-600">
            Managed by Penta 🐧
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CANTEEN_SNACK_ITEMS.map((snack) => {
            const isRedeemed = redeemedTokens.includes(snack.id);

            return (
              <div
                key={snack.id}
                id={`snack-card-${snack.id}`}
                className="bg-white border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_#000] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{snack.icon}</span>
                    <div>
                      <h4 className="font-black text-sm text-black leading-snug">
                        {snack.name}
                      </h4>
                      <div className="text-xs font-bold text-gray-600 mt-0.5">
                        Price: {snack.price} • <span className="text-amber-700 font-extrabold">{snack.points} XP</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  id={`redeem-btn-${snack.id}`}
                  onClick={() => handleRedeemSnack(snack)}
                  className={`w-full mt-3 py-2 px-3 rounded-xl border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isRedeemed
                      ? 'bg-[#86EFAC] text-black'
                      : 'bg-[#FFDE03] hover:bg-[#FACC15] text-black'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isRedeemed ? 'Order Active! (View Token)' : `Redeem for ${snack.points} XP`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Collectible Cartoon Mascot Stickers */}
      <div className="bg-white border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-black text-lg text-black font-['Fredoka'] flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" /> Mascot Badge Collection
            </h3>
            <p className="text-xs font-bold text-gray-600">
              Unlock animated badges by attending events and building streaks!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {(['tora', 'shiba', 'foxy', 'penta', 'bubu'] as MascotId[]).map((mId) => (
            <div
              key={mId}
              onClick={() => {
                cartoonAudio.playPop();
                onShowMascotPopup({
                  mascotId: mId,
                  title: `🏆 ${MASCOTS_DATA[mId].name} Badge Unlocked!`,
                  message: `${MASCOTS_DATA[mId].title}: ${MASCOTS_DATA[mId].desc}`,
                  type: 'celebration',
                });
              }}
              className="bg-amber-50/50 hover:bg-[#FFDE03] border-3 border-black rounded-2xl p-2 flex flex-col items-center justify-center cursor-pointer shadow-[3px_3px_0px_#000] active:scale-95 transition-all"
            >
              <CartoonMascot id={mId} mood="celebrating" customSize={44} animate={false} />
              <span className="text-[10px] font-black uppercase text-black mt-1">
                {mId}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
