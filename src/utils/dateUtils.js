/**
 * Get the dates for the current week (Monday to Sunday)
 * Returns an array of Date objects
 */
export const getWeekDates = () => {
    const dates = [];
    const curr = new Date();

    // First day is the day of the month - the day of the week
    // If today is Sunday (0), we need to go back 6 days to get Monday.
    // If today is Monday (1), we go back 0 days.
    // Formula: current_date - (current_day_num === 0 ? 6 : current_day_num - 1)
    const day = curr.getDay();
    const diff = curr.getDate() - (day === 0 ? 6 : day - 1);

    const monday = new Date(curr.setDate(diff));

    for (let i = 0; i < 7; i++) {
        const nextDay = new Date(monday);
        nextDay.setDate(monday.getDate() + i);
        dates.push(nextDay);
    }

    return dates;
};

/**
 * Format date to YYYY-MM-DD for storage/comparison
 */
export const formatDateKey = (date) => {
    return date.toISOString().split('T')[0];
};

/**
 * Format date for display (e.g., "Mon 01")
 */
export const formatDateDisplay = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
};

/**
 * Get Month and Year string (e.g. "February 2026")
 */
export const formatMonthYear = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

/**
 * Generate a grid of days for a given month (6 weeks / 42 days standard grid)
 * Includes padding days from prev/next month to fill the first/last rows.
 */
export const getMonthGrid = (year, month) => {
    const date = new Date(year, month, 1);
    const days = [];

    // Get day of week of the 1st (0 = Sunday, 1 = Monday, etc.)
    // We want Monday to be the first day of the week in the grid?
    // User asked for "Monday to Friday" before, but standard calendars usually start Sun or Mon.
    // Let's stick to Monday start for consistency with "Work Week" focus.

    let firstDayIndex = date.getDay();
    // Convert Sunday(0) to 7 so Mon(1) is start.
    // Mon=1, Tue=2, ... Sun=7.
    const startDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

    // Go back to the previous Monday to start the grid
    const startDate = new Date(year, month, 1 - startDay);

    // Generate 42 days (6 rows * 7 cols) to ensure consistent height
    for (let i = 0; i < 42; i++) {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        days.push(d);
    }

    return days;
};
