export interface Habit {
	id: string;
	user_id: string;
	category_id: string | null;
	title: string;
	icon: string;
	color: string;
	frequency: string;
	custom_days: string[];
	target_count: number;
	reminders_enabled: boolean;
	reminder_start: string | null;
	reminder_end: string | null;
	created_at: string;
}

export interface HabitLog {
	habit_id: string;
	status: boolean;
	count: number;
}
