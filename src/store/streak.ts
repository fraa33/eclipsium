export function nextStreak(
  current: number,
  lastWorkoutDate: string | null,
  today: string,
  yesterday: string
): number {
  if (lastWorkoutDate === today) return current;
  if (lastWorkoutDate === yesterday) return current + 1;
  return 1;
}

/** Calendar dates follow the device's timezone, not UTC midnight. */
export function localDateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftLocalDate(date: Date, days: number): string {
  const shifted = new Date(date.getTime());
  shifted.setDate(shifted.getDate() + days);
  return localDateKey(shifted);
}
