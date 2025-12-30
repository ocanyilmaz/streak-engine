import { describe, it, expect } from 'vitest';
import { calculateStreak } from '../src/calculateStreak.js';

describe('calculateStreak', () => {
    it('should handle empty input', () => {
        const result = calculateStreak([]);
        expect(result).toEqual({
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
            isActiveToday: false,
        });
    });

    it('should handle single date', () => {
        const result = calculateStreak(['2023-01-01']);
        expect(result).toEqual({
            currentStreak: 1,
            longestStreak: 1,
            lastActiveDate: '2023-01-01',
            isActiveToday: false,
        });
    });

    it('should handle consecutive dates', () => {
        const dates = ['2023-01-01', '2023-01-02', '2023-01-03'];
        const result = calculateStreak(dates);
        expect(result).toEqual({
            currentStreak: 3,
            longestStreak: 3,
            lastActiveDate: '2023-01-03',
            isActiveToday: false,
        });
    });

    it('should handle unordered dates', () => {
        const dates = ['2023-01-03', '2023-01-01', '2023-01-02'];
        const result = calculateStreak(dates);
        expect(result).toEqual({
            currentStreak: 3,
            longestStreak: 3,
            lastActiveDate: '2023-01-03',
            isActiveToday: false,
        });
    });

    it('should handle duplicate dates', () => {
        const dates = ['2023-01-01', '2023-01-01', '2023-01-02'];
        const result = calculateStreak(dates);
        expect(result).toEqual({
            currentStreak: 2,
            longestStreak: 2,
            lastActiveDate: '2023-01-02',
            isActiveToday: false,
        });
    });

    it('should handle broken streaks', () => {
        const dates = ['2023-01-01', '2023-01-02', '2023-01-04', '2023-01-05'];
        // Sorted: 2023-01-05, 2023-01-04, 2023-01-02, 2023-01-01
        // Current streak (up to 2023-01-05): 2 days (05, 04)
        // Longest streak: 2 days (05, 04) or (02, 01)
        const result = calculateStreak(dates);
        expect(result).toEqual({
            currentStreak: 2,
            longestStreak: 2,
            lastActiveDate: '2023-01-05',
            isActiveToday: false,
        });
    });

    it('should handle broken streaks with longer past streak', () => {
        const dates = ['2023-01-01', '2023-01-02', '2023-01-03', '2023-01-05', '2023-01-06'];
        // Sorted: 06, 05, 03, 02, 01
        // Current streak: 2 (06, 05)
        // Longest streak: 3 (03, 02, 01)
        const result = calculateStreak(dates);
        expect(result).toEqual({
            currentStreak: 2,
            longestStreak: 3,
            lastActiveDate: '2023-01-06',
            isActiveToday: false,
        });
    });

    it('should correctly identify isActiveToday', () => {
        const today = new Date().toISOString().split('T')[0];
        const result = calculateStreak([today]);
        expect(result.isActiveToday).toBe(true);
        expect(result.lastActiveDate).toBe(today);
    });

    it('should handle invalid dates gracefully', () => {
        const result = calculateStreak(['invalid-date', '2023-01-01']);
        expect(result).toEqual({
            currentStreak: 1,
            longestStreak: 1,
            lastActiveDate: '2023-01-01',
            isActiveToday: false
        })
    })
});
