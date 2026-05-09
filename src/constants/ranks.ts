import { HunterRank } from '../types';

export interface RankInfo {
  rank: HunterRank;
  title: string;
  minLevel: number;
  maxLevel: number;
  color: string;
  glowColor: string;
}

export const RANKS: RankInfo[] = [
  { rank: 'E', title: 'E-Rank Hunter', minLevel: 1, maxLevel: 3, color: '#888888', glowColor: 'rgba(136,136,136,0.5)' },
  { rank: 'D', title: 'D-Rank Hunter', minLevel: 4, maxLevel: 6, color: '#44aa44', glowColor: 'rgba(68,170,68,0.5)' },
  { rank: 'C', title: 'C-Rank Hunter', minLevel: 7, maxLevel: 9, color: '#4488ff', glowColor: 'rgba(68,136,255,0.5)' },
  { rank: 'B', title: 'B-Rank Hunter', minLevel: 10, maxLevel: 12, color: '#aa44ff', glowColor: 'rgba(170,68,255,0.5)' },
  { rank: 'A', title: 'A-Rank Hunter', minLevel: 13, maxLevel: 15, color: '#ff8844', glowColor: 'rgba(255,136,68,0.5)' },
  { rank: 'S', title: 'S-Rank Hunter', minLevel: 16, maxLevel: 99, color: '#ffd700', glowColor: 'rgba(255,215,0,0.5)' },
];

export function getRankForLevel(level: number): RankInfo {
  return RANKS.find(r => level >= r.minLevel && level <= r.maxLevel) || RANKS[0];
}
