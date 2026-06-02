import dayjs from "dayjs";

const extractDateStr = (val: string) => {
	if (!val) return "";
	return val.split("T")[0].split(" ")[0];
};

export function calculateHabitStats(
	logs: any[],
	frequency: string,
	customDays: string[],
	createdAt: string,
) {
	const completedDatesSet = new Set(
		logs.filter((l) => l.status === true).map((l) => extractDateStr(l.completed_at)),
	);

	const completedDates = Array.from(completedDatesSet).sort();
	const totalCompletions = completedDates.length;

	if (totalCompletions === 0) {
		return { totalCompletions: 0, currentStreak: 0, bestStreak: 0 };
	}

	let startStr = extractDateStr(createdAt);
	if (completedDates[0] < startStr) {
		startStr = completedDates[0];
	}

	const todayStr = dayjs().format("YYYY-MM-DD");
	const dayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

	let bestStreak = 0;
	let tempStreak = 0;

	let currentCheck = dayjs(startStr);
	const endCheck = dayjs(todayStr);

	while (currentCheck.isBefore(endCheck.add(1, "day"))) {
		const dateStr = currentCheck.format("YYYY-MM-DD");
		const dayKey = dayKeys[currentCheck.day()];

		const isScheduled =
			frequency === "daily" || (frequency === "custom" && customDays.includes(dayKey));

		if (isScheduled) {
			if (completedDatesSet.has(dateStr)) {
				tempStreak++;
				if (tempStreak > bestStreak) bestStreak = tempStreak;
			} else {
				if (dateStr !== todayStr) {
					tempStreak = 0;
				}
			}
		}
		currentCheck = currentCheck.add(1, "day");
	}

	let currentStreak = 0;
	let backwardCheck = dayjs(todayStr);
	const backwardEnd = dayjs(startStr).subtract(1, "day");

	while (backwardCheck.isAfter(backwardEnd)) {
		const dateStr = backwardCheck.format("YYYY-MM-DD");
		const dayKey = dayKeys[backwardCheck.day()];

		const isScheduled =
			frequency === "daily" || (frequency === "custom" && customDays.includes(dayKey));

		if (isScheduled) {
			if (completedDatesSet.has(dateStr)) {
				currentStreak++;
			} else {
				if (dateStr !== todayStr) {
					break;
				}
			}
		}
		backwardCheck = backwardCheck.subtract(1, "day");
	}

	return {
		totalCompletions,
		currentStreak,
		bestStreak,
	};
}
