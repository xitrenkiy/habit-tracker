import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import utc from "dayjs/plugin/utc";

dayjs.extend(isoWeek);
dayjs.extend(utc);

export const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export function getTodayString(): string {
	return dayjs.utc().format("YYYY-MM-DD");
}

export function formatWeekRange(start: string, end: string): string {
	return `${dayjs.utc(start).format("MMM D")} - ${dayjs.utc(end).format("MMM D")}`;
}

export function getWeekDays(offsetWeeks: number) {
	const monday = dayjs.utc().startOf("isoWeek").add(offsetWeeks, "week");
	return Array.from({ length: 7 }, (_, i) => {
		const date = monday.add(i, "day");
		return {
			day: date.format("ddd"),
			num: date.format("YYYY-MM-DD"),
			display: date.format("D"),
		};
	});
}

export function isToday(date: string): boolean {
	return dayjs.utc(date).isSame(dayjs.utc(), "day");
}

export function isFuture(date: string): boolean {
	return dayjs.utc(date).isAfter(dayjs.utc(), "day");
}

export function getDayKey(date: string): string {
	const isoDay = dayjs.utc(date).isoWeekday();
	return DAY_KEYS[isoDay - 1];
}
