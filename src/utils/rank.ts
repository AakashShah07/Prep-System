import { HunterRank } from '../types';
import { getRankForLevel } from '../constants/ranks';

export function getRankFromLevel(level: number): HunterRank {
  return getRankForLevel(level).rank;
}

export function isRankUp(oldLevel: number, newLevel: number): boolean {
  return getRankFromLevel(oldLevel) !== getRankFromLevel(newLevel);
}
