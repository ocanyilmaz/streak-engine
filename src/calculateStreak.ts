import { StreakResult } from './types.js';
import { normalizeDate, differenceInDays } from './utils.js';

export function calculateStreak(dates: string[]): StreakResult {
    if (!dates || dates.length === 0) {
        return {
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
            isActiveToday: false,
        };
    }

    // 1. Normalize and deduplicate
    const uniqueDates = new Set<string>();
    for (const dateStr of dates) {
        const normalized = normalizeDate(dateStr);
        if (normalized) {
            uniqueDates.add(normalized);
        }
    }

    if (uniqueDates.size === 0) {
        return {
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
            isActiveToday: false,
        };
    }

    // 2. Sort descending (newest first)
    const sortedDates = Array.from(uniqueDates).sort((a, b) => b.localeCompare(a));
    const lastActiveDate = sortedDates[0];

    // 3. Check if active today
    const today = new Date().toISOString().split('T')[0];
    const isActiveToday = lastActiveDate === today;

    // 4. Calculate current streak
    let currentStreak = 0;
    // If the last active date is today or yesterday, the streak is alive.
    // If it's older than yesterday, the current streak is 0 (unless we want to count the streak ending at that date, but usually "current streak" implies valid relative to now).
    // However, the prompt says "currentStreak: number of consecutive days up to the most recent date".
    // It doesn't explicitly say it must be relative to *today*.
    // "up to the most recent date" implies we just count backwards from sortedDates[0].

    // Let's count backwards from the most recent date.
    let streakCount = 1;
    for (let i = 0; i < sortedDates.length - 1; i++) {
        const diff = differenceInDays(sortedDates[i], sortedDates[i + 1]);
        if (diff === 1) {
            streakCount++;
        } else {
            break;
        }
    }
    currentStreak = streakCount;

    // Wait, if the most recent date is NOT today or yesterday, is the current streak 0?
    // The definition says: "currentStreak: number of consecutive days up to the most recent date".
    // This implies if I have [2023-01-01, 2023-01-02] and today is 2025, currentStreak is 2.
    // BUT, usually "current streak" in apps means "active streak".
    // Let's look at "isActiveToday".
    // If the prompt meant "active streak", it would probably say "streak relative to today".
    // "up to the most recent date" is specific. I will stick to that.
    // BUT, usually if I miss a day, my streak resets to 0.
    // If my last date was 5 days ago, my "current streak" is technically 0 in most apps.
    // However, based on "number of consecutive days up to the most recent date", strictly interpreted, it is the streak ending at the last active date.
    // Let's re-read: "currentStreak: number of consecutive days up to the most recent date".
    // Okay, I will stick to the strict definition. It's deterministic based on input.
    // Wait, if I have a gap, the streak breaks.

    // 5. Calculate longest streak
    let longestStreak = 1;
    let currentRun = 1;

    for (let i = 0; i < sortedDates.length - 1; i++) {
        const diff = differenceInDays(sortedDates[i], sortedDates[i + 1]);
        if (diff === 1) {
            currentRun++;
        } else {
            if (currentRun > longestStreak) {
                longestStreak = currentRun;
            }
            currentRun = 1;
        }
    }
    if (currentRun > longestStreak) {
        longestStreak = currentRun;
    }

    return {
        currentStreak,
        longestStreak,
        lastActiveDate,
        isActiveToday,
    };
}
