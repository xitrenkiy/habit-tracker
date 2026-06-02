import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(utc);
dayjs.extend(isoWeek);

import { supabase } from "@/lib/supabase";
import { useHabitsContext } from "@/context/HabitsContext";
import { Habit, HabitLog } from "@/types/habit";
import { getDayKey } from "@/utils/date";
import { refreshHabitReminders, syncActiveReminders } from "@/lib/reminders";

interface AddHabitParams {
	title: string;
	frequency: string;
	icon: string;
	color: string;
	custom_days: string[];
	reminders_enabled: boolean;
	reminder_start: string | null;
	reminder_end: string | null;
	target_count: number;
}

export async function calculateStreak(habits: Habit[]): Promise<number> {
	if (habits.length === 0) return 0;

	const { data: logs } = await supabase
		.from("habit_logs")
		.select("habit_id, completed_at, status")
		.eq("status", true);

	if (!logs || logs.length === 0) return 0;

	const getHabitsForDate = (dateStr: string) => {
		const dayKey = getDayKey(dateStr);
		return habits.filter((h) => {
			const created = dayjs.utc(h.created_at).format("YYYY-MM-DD");
			if (created > dateStr) return false;
			if (h.frequency === "daily") return true;
			if (h.frequency === "custom") return h.custom_days?.includes(dayKey);
			return false;
		});
	};

	const isDateComplete = (dateStr: string) => {
		const habitsForDay = getHabitsForDate(dateStr);
		if (habitsForDay.length === 0) return null;
		const completedIds = logs.filter((l) => l.completed_at === dateStr).map((l) => l.habit_id);
		return habitsForDay.every((h) => completedIds.includes(h.id));
	};

	let streak = 0;
	let cursor = dayjs.utc();

	for (let i = 0; i < 365; i++) {
		const dateStr = cursor.format("YYYY-MM-DD");
		const result = isDateComplete(dateStr);

		if (result === null) {
			cursor = cursor.subtract(1, "day");
			continue;
		}

		if (!result) break;

		streak++;
		cursor = cursor.subtract(1, "day");
	}

	return streak;
}

export function useHabits() {
	const { habits, loading, refetch } = useHabitsContext();

	async function addHabit(params: AddHabitParams) {
		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) throw new Error("User session not found");
			const { error } = await supabase
				.from("habits")
				.insert([{ user_id: user.id, ...params }]);
			if (error) throw error;
			if (params.reminders_enabled) await refreshHabitReminders();
			await refetch();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function deleteHabit(id: string) {
		try {
			const { error } = await supabase.from("habits").delete().eq("id", id);
			if (error) throw error;
			await syncActiveReminders();
			await refetch();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function updateHabit(id: string, data: Partial<Habit>) {
		try {
			const { error } = await supabase.from("habits").update(data).eq("id", id);
			if (error) throw error;
			const shouldRefreshReminders =
				"reminders_enabled" in data ||
				"reminder_start" in data ||
				"reminder_end" in data ||
				"title" in data;
			if (shouldRefreshReminders) {
				await refreshHabitReminders();
			}
			await refetch();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function toggleHabitComplete(habitId: string, date: string, currentStatus: boolean) {
		try {
			const logsData = await fetchLogsForDate(date);
			const existing = logsData.find((l: any) => l.habit_id === habitId);
			const habit = habits.find((h) => h.id === habitId);
			const target = habit?.target_count ?? 1;

			if (!existing) {
				const { error } = await supabase.from("habit_logs").insert({
					habit_id: habitId,
					completed_at: date,
					status: target === 1,
					count: 1,
				});
				if (error) throw error;
			} else if (existing.count < target) {
				const newCount = existing.count + 1;
				const { error } = await supabase
					.from("habit_logs")
					.update({ count: newCount, status: newCount >= target })
					.eq("habit_id", habitId)
					.eq("completed_at", date);
				if (error) throw error;
			} else {
				const { error } = await supabase
					.from("habit_logs")
					.delete()
					.eq("habit_id", habitId)
					.eq("completed_at", date);
				if (error) throw error;
			}

			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function fetchLogsForDate(date: string): Promise<HabitLog[]> {
		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) return [];
			const { data, error } = await supabase
				.from("habit_logs")
				.select("habit_id, status, count")
				.eq("completed_at", date);
			if (error) throw error;
			return data || [];
		} catch {
			return [];
		}
	}

	return { habits, loading, refetch, addHabit, deleteHabit, toggleHabitComplete, fetchLogsForDate, updateHabit };
}
