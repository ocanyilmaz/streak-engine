/**
 * Normalizes a date string to YYYY-MM-DD format.
 * Returns null if the date is invalid.
 */
export function normalizeDate(dateStr: string): string | null {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
        return null;
    }
    return date.toISOString().split('T')[0];
}

/**
 * Calculates the difference in days between two dates (date1 - date2).
 * Expects YYYY-MM-DD strings.
 */
export function differenceInDays(date1: string, date2: string): number {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = d1.getTime() - d2.getTime();
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
}
