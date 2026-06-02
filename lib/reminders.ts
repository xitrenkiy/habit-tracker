import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { supabase } from "@/lib/supabase";
import { Habit } from "@/types/habit";

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: false,
		shouldSetBadge: false,
		shouldShowBanner: true,
		shouldShowList: true,
	}),
});

export function toDatabaseTime(time: string) {
	const match = time.trim().match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i);
	if (!match) return "08:00:00";

	const [, rawHour, minute, period] = match;
	let hour = Number(rawHour);
	if (period.toUpperCase() === "PM" && hour !== 12) hour += 12;
	if (period.toUpperCase() === "AM" && hour === 12) hour = 0;

	return `${String(hour).padStart(2, "0")}:${minute}:00`;
}

function parseDatabaseTime(time: string) {
	const [hour = "8", minute = "0"] = time.split(":");

	return {
		hour: Number(hour),
		minute: Number(minute),
	};
}

async function ensureNotificationChannel() {
	if (Platform.OS !== "android") return;

	await Notifications.setNotificationChannelAsync("habit-reminders", {
		name: "Habit reminders",
		importance: Notifications.AndroidImportance.DEFAULT,
	});
}

export async function ensureNotificationsPermission() {
	await ensureNotificationChannel();

	const current = await Notifications.getPermissionsAsync();
	if (current.granted) return true;

	const requested = await Notifications.requestPermissionsAsync();
	return requested.granted;
}

async function scheduleReminderNotification(title: string, timeOfDay: string) {
	const { hour, minute } = parseDatabaseTime(timeOfDay);

	await Notifications.scheduleNotificationAsync({
		content: {
			title: "Habit reminder",
			body: `Time for "${title}"`,
			sound: false,
		},
		trigger: {
			type: Notifications.SchedulableTriggerInputTypes.DAILY,
			hour,
			minute,
			channelId: Platform.OS === "android" ? "habit-reminders" : undefined,
		} as Notifications.NotificationTriggerInput,
	});
}

export async function syncActiveReminders() {
	const {
		data: { session },
	} = await supabase.auth.getSession();
	const user = session?.user;
	if (!user) return;

	await Notifications.cancelAllScheduledNotificationsAsync();

	const { data, error } = await supabase
		.from("habits")
		.select("id, title, reminders_enabled, reminder_start, reminder_end")
		.eq("user_id", user.id)
		.eq("reminders_enabled", true);

	if (error || !data) return;

	const hasPermission = await ensureNotificationsPermission();
	if (!hasPermission) return;

	for (const habit of data as Pick<Habit, "title" | "reminder_start" | "reminder_end">[]) {
		const times = [habit.reminder_start, habit.reminder_end]
			.filter((time): time is string => !!time)
			.map(toDatabaseTime);

		for (const time of Array.from(new Set(times))) {
			await scheduleReminderNotification(habit.title, time);
		}
	}
}

export async function refreshHabitReminders() {
	await syncActiveReminders();
	return { success: true };
}
