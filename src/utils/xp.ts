export function xpForLevel(level: number): number {
  return level * 150;
}

export function calculateLevel(totalXp: number): { level: number; currentXp: number; xpToNext: number } {
  let level = 1;
  let remaining = totalXp;

  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }

  return {
    level,
    currentXp: remaining,
    xpToNext: xpForLevel(level),
  };
}

export function calculateQuestXp(baseXp: number, subQuestsCompleted: number, streak: number): number {
  const subQuestBonus = subQuestsCompleted * 25;
  const streakMultiplier = 1 + (streak * 0.1);
  return Math.floor((baseXp + subQuestBonus) * streakMultiplier);
}

export function calculateBossXp(baseXp: number, subQuestsCompleted: number, streak: number): number {
  const subQuestBonus = subQuestsCompleted * 50;
  const streakMultiplier = 1 + (streak * 0.1);
  return Math.floor((baseXp + subQuestBonus) * streakMultiplier);
}
