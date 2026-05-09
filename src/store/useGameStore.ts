import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlayerState, PlayerStats, AppSettings, QuestStatus } from '../types';
import { QUEST_DATA } from '../constants/quests';
import { calculateLevel } from '../utils/xp';
import { getRankFromLevel, isRankUp } from '../utils/rank';
import { getTodayISO } from '../utils/dates';

const EMPTY_ARRAY: string[] = [];

interface QuestProgress {
  [questDay: number]: {
    completedSubQuests: string[];
    status: QuestStatus;
  };
}

interface GameState {
  player: PlayerState;
  questProgress: QuestProgress;
  settings: AppSettings;
  // Transient state (not persisted but used for triggering animations)
  pendingLevelUp: boolean;
  pendingRankUp: boolean;
  pendingQuestComplete: number | null;
  newAchievements: string[];
}

interface GameActions {
  completeSubQuest: (day: number, subQuestId: string) => void;
  checkInToday: () => void;
  dismissLevelUp: () => void;
  dismissRankUp: () => void;
  dismissQuestComplete: () => void;
  dismissAchievement: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  resetProgress: () => void;
  getQuestStatus: (day: number) => QuestStatus;
  getCompletedSubQuests: (day: number) => string[];
}

type GameStore = GameState & GameActions;

const initialPlayer: PlayerState = {
  hunterName: 'Hunter',
  level: 1,
  xp: 0,
  xpToNextLevel: 150,
  rank: 'E',
  hp: 100,
  maxHp: 100,
  mp: 100,
  maxMp: 100,
  stats: {
    coding: 0,
    aptitude: 0,
    reasoning: 0,
    csFundamentals: 0,
    communication: 0,
  },
  streak: 0,
  lastLoginDate: '',
  achievements: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      player: { ...initialPlayer },
      questProgress: {},
      settings: {
        soundEnabled: true,
        hapticsEnabled: true,
      },
      pendingLevelUp: false,
      pendingRankUp: false,
      pendingQuestComplete: null,
      newAchievements: [],

      completeSubQuest: (day: number, subQuestId: string) => {
        const state = get();
        const quest = QUEST_DATA.find(q => q.day === day);
        if (!quest) return;

        const progress = state.questProgress[day] || {
          completedSubQuests: [],
          status: 'in-progress' as QuestStatus,
        };

        if (progress.completedSubQuests.includes(subQuestId)) return;

        const newCompleted = [...progress.completedSubQuests, subQuestId];
        const allDone = newCompleted.length >= quest.subQuests.length;
        const newStatus: QuestStatus = allDone ? 'completed' : 'in-progress';

        // Calculate XP gain
        let xpGain = 25; // per sub-quest
        if (allDone) {
          xpGain += quest.isBossFight ? quest.xpReward : quest.xpReward;
        }

        const totalXp = state.player.xp + xpGain;
        const { level: newLevel, currentXp, xpToNext } = calculateLevel(totalXp);
        const oldLevel = state.player.level;
        const rankUp = isRankUp(oldLevel, newLevel);
        const newRank = getRankFromLevel(newLevel);

        // Apply stat rewards if quest completed
        const newStats = { ...state.player.stats };
        if (allDone && quest.statRewards) {
          for (const [key, value] of Object.entries(quest.statRewards)) {
            if (value) {
              newStats[key as keyof PlayerStats] = Math.min(
                100,
                newStats[key as keyof PlayerStats] + value
              );
            }
          }
        }

        // HP/MP updates
        const hpGain = allDone ? 10 : 3;
        const mpGain = allDone ? 15 : 5;

        // Check achievements
        const completedQuestCount = Object.values({
          ...state.questProgress,
          [day]: { completedSubQuests: newCompleted, status: newStatus },
        }).filter(p => p.status === 'completed').length;

        const newAchievements: string[] = [];
        const existingAchievements = state.player.achievements;

        if (completedQuestCount >= 1 && !existingAchievements.includes('first-quest')) {
          newAchievements.push('first-quest');
        }
        if (completedQuestCount >= 14 && !existingAchievements.includes('all-quests')) {
          newAchievements.push('all-quests');
        }
        if (allDone && quest.isBossFight) {
          const bossAchId = day === 9 ? 'boss-1' : day === 12 ? 'boss-2' : day === 14 ? 'boss-3' : null;
          if (bossAchId && !existingAchievements.includes(bossAchId)) {
            newAchievements.push(bossAchId);
          }
        }
        if (newRank === 'C' && !existingAchievements.includes('rank-c')) newAchievements.push('rank-c');
        if (newRank === 'A' && !existingAchievements.includes('rank-a')) newAchievements.push('rank-a');
        if (newRank === 'S' && !existingAchievements.includes('rank-s')) newAchievements.push('rank-s');
        if (newStats.coding >= 50 && !existingAchievements.includes('coding-master')) {
          newAchievements.push('coding-master');
        }

        set({
          questProgress: {
            ...state.questProgress,
            [day]: { completedSubQuests: newCompleted, status: newStatus },
          },
          player: {
            ...state.player,
            xp: totalXp,
            level: newLevel,
            xpToNextLevel: xpToNext,
            rank: newRank,
            hp: Math.min(state.player.maxHp, state.player.hp + hpGain),
            mp: Math.min(state.player.maxMp, state.player.mp + mpGain),
            stats: newStats,
            achievements: [...existingAchievements, ...newAchievements],
          },
          pendingLevelUp: newLevel > oldLevel,
          pendingRankUp: rankUp,
          pendingQuestComplete: allDone ? day : null,
          newAchievements,
        });
      },

      checkInToday: () => {
        const state = get();
        const today = getTodayISO();
        if (state.player.lastLoginDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayISO = yesterday.toISOString().split('T')[0];

        const isConsecutive = state.player.lastLoginDate === yesterdayISO;
        const newStreak = isConsecutive ? state.player.streak + 1 : 1;

        const newAchievements: string[] = [];
        const existing = state.player.achievements;
        if (newStreak >= 3 && !existing.includes('streak-3')) newAchievements.push('streak-3');
        if (newStreak >= 7 && !existing.includes('streak-7')) newAchievements.push('streak-7');
        if (newStreak >= 14 && !existing.includes('streak-14')) newAchievements.push('streak-14');

        // Daily HP decay (lose 5 HP per day, min 20)
        const hpDecay = isConsecutive ? 0 : 5;
        const mpDecay = isConsecutive ? 0 : 10;

        set({
          player: {
            ...state.player,
            lastLoginDate: today,
            streak: newStreak,
            hp: Math.max(20, state.player.hp - hpDecay),
            mp: Math.max(20, state.player.mp - mpDecay),
            achievements: [...existing, ...newAchievements],
          },
          newAchievements: [...state.newAchievements, ...newAchievements],
        });
      },

      dismissLevelUp: () => set({ pendingLevelUp: false }),
      dismissRankUp: () => set({ pendingRankUp: false }),
      dismissQuestComplete: () => set({ pendingQuestComplete: null }),
      dismissAchievement: (id: string) =>
        set(state => ({
          newAchievements: state.newAchievements.filter(a => a !== id),
        })),

      updateSettings: (newSettings) =>
        set(state => ({
          settings: { ...state.settings, ...newSettings },
        })),

      resetProgress: () =>
        set({
          player: { ...initialPlayer },
          questProgress: {},
          pendingLevelUp: false,
          pendingRankUp: false,
          pendingQuestComplete: null,
          newAchievements: [],
        }),

      getQuestStatus: (day: number): QuestStatus => {
        const progress = get().questProgress[day];
        if (progress) return progress.status;
        return 'available';
      },

      getCompletedSubQuests: (day: number): string[] => {
        return get().questProgress[day]?.completedSubQuests ?? EMPTY_ARRAY;
      },
    }),
    {
      name: 'prep-system-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        player: state.player,
        questProgress: state.questProgress,
        settings: state.settings,
      }),
    }
  )
);
