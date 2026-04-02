import moment from "moment";
import "moment/locale/uz-latn";

moment.locale("uz-latn");

export const yearFormat = (date: string | Date): string => {
  if (!date) return "";
  return moment(date).format("YYYY");
};

export const fullDateFormat = (date: string | Date): string => {
  if (!date) return "";
  return moment(date).format("D MMMM YYYY");
};

export const fullDateTimeFormat = (date: string | Date): string => {
  if (!date) return "";
  return moment(date).format("D-MMMM, YYYY HH:mm");
};

export const shortDateFormat = (date: string | Date): string => {
  if (!date) return "";
  return moment(date).format("DD.MM.YYYY");
};

export const timeAgo = (date: string | Date): string => {
  if (!date) return "";

  const now = moment();
  const past = moment(date);

  const diffInSeconds = now.diff(past, "second");
  const diffInMinutes = now.diff(past, "minute");
  const diffInHours = now.diff(past, "hour");
  const diffInDays = now.diff(past, "day");
  const diffInWeeks = now.diff(past, "week");
  const diffInMonths = now.diff(past, "month");
  const diffInYears = now.diff(past, "year");

  if (diffInSeconds < 60) {
    return "hozir";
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

export const timeAgoFull = (date: string | Date): string => {
  if (!date) return "";
  const now = moment();
  const target = moment(date);

  if (!target.isValid()) return "";

  const isFuture = target.isAfter(now);
  const seconds = Math.abs(now.diff(target, "second"));
  const minutes = Math.abs(now.diff(target, "minute"));
  const hours = Math.abs(now.diff(target, "hour"));
  const days = Math.abs(now.diff(target, "day"));
  const weeks = Math.abs(now.diff(target, "week"));
  const months = Math.abs(now.diff(target, "month"));
  const years = Math.abs(now.diff(target, "year"));

  const suffix = isFuture ? "keyin" : "oldin";

  if (seconds < 45) return isFuture ? "hozirda" : "hozirgina";
  if (minutes < 60) return `${Math.max(1, minutes)} daqiqa ${suffix}`;
  if (hours < 24) return `${Math.max(1, hours)} soat ${suffix}`;
  if (days < 7) return `${Math.max(1, days)} kun ${suffix}`;
  if (weeks < 5) return `${Math.max(1, weeks)} hafta ${suffix}`;
  if (months < 12) return `${Math.max(1, months)} oy ${suffix}`;
  return `${Math.max(1, years)} yil ${suffix}`;
};
