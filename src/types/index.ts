export type HunterRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export type QuestCategory = 'quant' | 'reasoning' | 'coding' | 'core-cs' | 'mock-test' | 'revision';
export type QuestStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export interface PlayerStats {
  coding: number;
  aptitude: number;
  reasoning: number;
  csFundamentals: number;
  communication: number;
}

export interface PlayerState {
  hunterName: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  rank: HunterRank;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  stats: PlayerStats;
  streak: number;
  lastLoginDate: string;
  achievements: string[];
}

export interface SubQuest {
  id: string;
  title: string;
  completed: boolean;
  type: 'problem' | 'study' | 'quiz' | 'timed-practice' | 'mock';
  timerMinutes?: number;
  resources?: string[];
}

export interface Quest {
  day: number;
  date: string;
  title: string;
  category: QuestCategory;
  description: string;
  subQuests: SubQuest[];
  xpReward: number;
  statRewards: Partial<PlayerStats>;
  isBossFight: boolean;
  bossName?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: AchievementCondition;
}

export type AchievementCondition =
  | { type: 'quests_completed'; count: number }
  | { type: 'streak'; days: number }
  | { type: 'stat_reached'; stat: keyof PlayerStats; value: number }
  | { type: 'rank_reached'; rank: HunterRank }
  | { type: 'boss_defeated'; day: number }
  | { type: 'all_subquests'; day: number };

export interface AppSettings {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}
