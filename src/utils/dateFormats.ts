import moment from 'moment';
import 'moment/locale/uz-latn';

moment.locale('uz-latn');

/**
 * Format date to year only (e.g., "2024")
 */
export const yearFormat = (date: string | Date): string => {
    if (!date) return '';
    return moment(date).format('YYYY');
};

/**
 * Format date to full date (e.g., "4 Fevral 2024")
 */
export const fullDateFormat = (date: string | Date): string => {
    if (!date) return '';
    return moment(date).format('D MMMM YYYY');
};

/**
 * Format date to full date with time (e.g., "4-Fevral, 2024 14:30")
 */
export const fullDateTimeFormat = (date: string | Date): string => {
    if (!date) return '';
    return moment(date).format('D-MMMM, YYYY HH:mm');
};

/**
 * Format date to short format (e.g., "04.02.2024")
 */
export const shortDateFormat = (date: string | Date): string => {
    if (!date) return '';
    return moment(date).format('DD.MM.YYYY');
};

/**
 * Get relative time (e.g., "2 hours ago", "3 days ago")
 */
export const timeAgo = (date: string | Date): string => {
    if (!date) return '';

    const now = moment();
    const past = moment(date);

    const diffInSeconds = now.diff(past, 'second');
    const diffInMinutes = now.diff(past, 'minute');
    const diffInHours = now.diff(past, 'hour');
    const diffInDays = now.diff(past, 'day');
    const diffInWeeks = now.diff(past, 'week');
    const diffInMonths = now.diff(past, 'month');
    const diffInYears = now.diff(past, 'year');

    if (diffInSeconds < 60) {
        return 'hozir';
    } else if (diffInMinutes < 60) {
        return `${diffInMinutes}min`;
    } else if (diffInHours < 24) {
        return `${diffInHours}h`;
    } else if (diffInDays < 7) {
        return `${diffInDays}d`;
    } else if (diffInWeeks < 4) {
        return `${diffInWeeks}w`;
    } else if (diffInMonths < 12) {
        return `${diffInMonths}mo`;
    } else {
        return `${diffInYears}y`;
    }
};

/**
 * Get formatted relative time with full text
 */
export const timeAgoFull = (date: string | Date): string => {
    if (!date) return '';
    return moment(date).fromNow();
};
