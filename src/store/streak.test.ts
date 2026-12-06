import assert from 'node:assert';
import { nextStreak, localDateKey, shiftLocalDate } from './streak.ts';

const TODAY = '2026-06-21';
const YESTERDAY = '2026-06-20';

assert.strictEqual(nextStreak(5, YESTERDAY, TODAY, YESTERDAY), 6);
assert.strictEqual(nextStreak(5, TODAY, TODAY, YESTERDAY), 5);
assert.strictEqual(nextStreak(5, '2026-06-10', TODAY, YESTERDAY), 1);
assert.strictEqual(nextStreak(0, null, TODAY, YESTERDAY), 1);

// Streaks continue across month and year boundaries, without double-counting a day.
assert.strictEqual(nextStreak(3, '2026-06-30', '2026-07-01', '2026-06-30'), 4);
assert.strictEqual(nextStreak(7, '2026-12-31', '2027-01-01', '2026-12-31'), 8);
assert.strictEqual(nextStreak(8, '2027-01-01', '2027-01-01', '2026-12-31'), 8);
assert.strictEqual(nextStreak(8, '2026-12-30', '2027-01-01', '2026-12-31'), 1);

const nearMidnight = new Date(2027, 0, 1, 0, 5);
assert.strictEqual(localDateKey(nearMidnight), '2027-01-01');
assert.strictEqual(shiftLocalDate(nearMidnight, -1), '2026-12-31');
assert.strictEqual(localDateKey(nearMidnight), '2027-01-01');
assert.strictEqual(shiftLocalDate(new Date(2024, 2, 1, 12), -1), '2024-02-29');
assert.strictEqual(shiftLocalDate(new Date(2026, 9, 25, 12), -1), '2026-10-24');

console.log('streak self-check: OK');
