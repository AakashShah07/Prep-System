import { format, differenceInDays, parseISO, isToday, isBefore, startOfDay } from 'date-fns';

const START_DATE = '2026-05-09';

export function getStartDate(): Date {
  return parseISO(START_DATE);
}

export function getCurrentDay(): number {
  const today = startOfDay(new Date());
  const start = startOfDay(parseISO(START_DATE));
  const diff = differenceInDays(today, start);
  return Math.max(1, Math.min(14, diff + 1));
}

export function isDayUnlocked(day: number): boolean {
  const today = startOfDay(new Date());
  const start = startOfDay(parseISO(START_DATE));
  const dayDate = new Date(start);
  dayDate.setDate(dayDate.getDate() + day - 1);
  return !isBefore(today, startOfDay(dayDate));
}

export function isDayToday(day: number): boolean {
  const start = startOfDay(parseISO(START_DATE));
  const dayDate = new Date(start);
  dayDate.setDate(dayDate.getDate() + day - 1);
  return isToday(dayDate);
}

export function formatQuestDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d (EEE)');
}

export function getTodayISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}
