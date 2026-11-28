import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Trophy,
  Flame,
  Award,
  Star,
  CheckCircle2,
  Lock,
  Zap,
  TrendingUp,
  Sparkles
} from 'lucide-react';

export const AchievementsView: React.FC = () => {
  const { badges, currentUser } = useApp();

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-amber-950 text-amber-400 border border-amber-800/60">
                <Trophy className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Achievements, Badges & XP Milestones
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Rewarding proactive skill acquisition, high assessment scores, and practical ocean data research execution.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-slate-300">Total XP: <strong className="text-amber-300 font-extrabold">{currentUser.totalXp} XP</strong></span>
            </div>
            <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 flex items-center space-x-2">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-slate-300">Streak: <strong className="text-orange-400 font-extrabold">{currentUser.streakDays} Days</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress & Milestone Level Tier */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 p-6 rounded-2xl border border-amber-500/40 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Current Level Tier</span>
            <span className="text-xs text-white font-extrabold">Level 4 Ocean Data Practitioner</span>
          </div>
          <span className="text-xs text-amber-300 font-semibold">{currentUser.totalXp} / 1500 XP to Level 5</span>
        </div>

        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${(currentUser.totalXp / 1500) * 100}%` }}
          ></div>
        </div>
        <p className="text-[11px] text-slate-400">
          Earn +250 XP by finishing the next AI Machine Learning for Weather Prediction project to reach Level 5.
        </p>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">
            Available & Unlocked Badges ({unlockedCount} of {badges.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all flex items-start space-x-4 ${
                badge.unlocked
                  ? 'bg-slate-900 border-amber-500/40 shadow-lg'
                  : 'bg-slate-950/40 border-slate-800 opacity-60'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${
                  badge.unlocked
                    ? 'bg-amber-950/60 text-amber-400 border-amber-700/60 shadow-md'
                    : 'bg-slate-900 text-slate-600 border-slate-800'
                }`}
              >
                {badge.icon || <Award className="w-6 h-6" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white truncate">{badge.name}</h4>
                  {badge.unlocked ? (
                    <span className="text-[9.5px] bg-emerald-950 text-emerald-300 border border-emerald-700/50 px-2 py-0.5 rounded-full font-bold uppercase">
                      Unlocked
                    </span>
                  ) : (
                    <span className="text-[9.5px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-medium">
                      Locked
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{badge.description}</p>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80 text-[10px]">
                  <span className="text-amber-400 font-bold">+{badge.xpValue} XP</span>
                  <span className="text-slate-500">{badge.unlockedDate || 'In Progress'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
