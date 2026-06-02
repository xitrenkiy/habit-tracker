import React, { useEffect, useState, useMemo } from "react";
import { View, ScrollView, TextInput, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Target } from "lucide-react-native";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(utc);
dayjs.extend(isoWeek);

import { supabase } from "@/lib/supabase";
import { useHabits, calculateStreak } from "@/hooks/useHabits";
import { useCategories } from "@/hooks/useCategories";
import { useTags } from "@/hooks/useTags";

import Header from "@/components/layout/Header";
import WeeklyCalendar from "@/components/layout/WeeklyCalendar";
import HabitCard from "@/components/habits/HabitCard";
import EmptyState from "@/components/ui/EmptyState";
import { EditHabitModal } from "@/components/edit-modal";
import { DailyProgress } from "@/components/habits";

import { getTodayString, getDayKey } from "@/utils/date";
import { Habit, HabitLog } from "@/types/habit";

function getGreeting() {
	const hour = dayjs.utc().hour();
	if (hour < 12) return "Good Morning,";
	if (hour < 18) return "Good Afternoon,";
	return "Good Evening,";
}

export default function TodayActive() {
	const router = useRouter();
	const [userName, setUserName] = useState("User");
	const [selectedDate, setSelectedDate] = useState(getTodayString());
	const [search, setSearch] = useState("");
	const [logs, setLogs] = useState<HabitLog[]>([]);
	const [authLoading, setAuthLoading] = useState(true);
	const [streak, setStreak] = useState(0);
	const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

	const {
		habits,
		loading: dbLoading,
		toggleHabitComplete,
		fetchLogsForDate,
		deleteHabit,
		updateHabit,
	} = useHabits();
	const { categories } = useCategories();
	const { tags, getTagIdsForHabit, toggleHabitTag } = useTags();

	useEffect(() => {
		async function loadProfile() {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) return;
			if (user?.user_metadata?.full_name) setUserName(user.user_metadata.full_name);
			setAuthLoading(false);
		}
		loadProfile();
	}, []);

	useEffect(() => {
		loadLogs();
	}, [selectedDate, habits]);

	useEffect(() => {
		if (!dbLoading && habits.length > 0) loadStreak();
	}, [dbLoading, habits]);

	async function loadLogs() {
		const data = await fetchLogsForDate(selectedDate);
		setLogs(data);
	}

	async function loadStreak() {
		const s = await calculateStreak(habits);
		setStreak(s);
	}

	async function handleToggle(habitId: string) {
		const diffDays = dayjs.utc().diff(dayjs.utc(selectedDate), "day");
		if (diffDays > 2 || diffDays < 0) return;
		const current = logs.find((l) => l.habit_id === habitId);
		const isCompleted = current?.status ?? false;
		await toggleHabitComplete(habitId, selectedDate, isCompleted);
		await loadLogs();
		await loadStreak();
	}

	async function handleDelete(habitId: string) {
		await deleteHabit(habitId);
		await loadLogs();
		await loadStreak();
	}

	async function handleSaveEdit(id: string, data: Partial<Habit>) {
		await updateHabit(id, data);
	}

	async function handleAssignCategory(habitId: string, categoryId: string | null) {
		await updateHabit(habitId, { category_id: categoryId });
	}

	async function handleToggleTag(habitId: string, tagId: string) {
		await toggleHabitTag(habitId, tagId);
	}

	const filteredHabits = useMemo(() => {
		const currentDayKey = getDayKey(selectedDate);
		return habits.filter((h) => {
			const createdDate = dayjs.utc(h.created_at).format("YYYY-MM-DD");
			const matchesDate = createdDate <= selectedDate;
			const matchesSearch = !search.trim() || h.title.toLowerCase().includes(search.toLowerCase());
			let matchesFrequency = true;
			if (h.frequency === "custom") {
				matchesFrequency = Array.isArray(h.custom_days) && h.custom_days.includes(currentDayKey);
			}
			return matchesDate && matchesSearch && matchesFrequency;
		});
	}, [habits, search, selectedDate]);

	const completedCount = logs.filter((l) => l.status).length;
	const totalCount = filteredHabits.length;

	if (authLoading || dbLoading) {
		return (
			<View className="flex-1 justify-center items-center bg-slate-50">
				<ActivityIndicator size="large" color="#0d9488" />
			</View>
		);
	}

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
			>
				<Header userName={userName} streak={streak} greeting={getGreeting()} />

				<DailyProgress completedCount={completedCount} totalCount={totalCount} />

				<WeeklyCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />

				<View className="flex-row items-center bg-white border border-slate-100 rounded-2xl p-3 mb-6 shadow-sm">
					<Search size={20} color="#94a3b8" />
					<TextInput
						style={{
							fontFamily: "PoppinsRegular",
							paddingVertical: 0,
							textAlignVertical: "center",
							includeFontPadding: false,
						}}
						className="flex-1 ml-3 text-base text-slate-800"
						placeholder="Search habits..."
						placeholderTextColor="#94a3b8"
						value={search}
						onChangeText={setSearch}
					/>
				</View>

				{filteredHabits.length === 0 ? (
					<EmptyState
						icon={<Target size={40} color="#0d9488" />}
						title={search ? "No habits found" : "No habits yet"}
						description={
							search
								? "Try a different search term"
								: "Click the + button below to create your very first habit!"
						}
					/>
				) : (
					<View className="flex-row flex-wrap justify-between">
						{filteredHabits.map((habit) => {
							const isCompleted = logs.some((l) => l.habit_id === habit.id && l.status);
							const diffDays = dayjs.utc().diff(dayjs.utc(selectedDate), "day");
							const isLocked = diffDays > 2 || diffDays < 0;
							return (
								<HabitCard
									key={habit.id}
									title={habit.title}
									icon={habit.icon}
									color={habit.color}
									isCompleted={isCompleted}
									currentCount={logs.find((l) => l.habit_id === habit.id)?.count ?? 0}
									targetCount={habit.target_count ?? 1}
									categoryId={habit.category_id}
									categories={categories}
									tags={tags}
									selectedTagIds={getTagIdsForHabit(habit.id)}
									isLocked={isLocked}
									onToggle={() => handleToggle(habit.id)}
									onPress={() => router.push({ pathname: "/habit/[id]", params: { id: habit.id } })}
									onEdit={() => setEditingHabit(habit)}
									onDelete={() => handleDelete(habit.id)}
									onStats={() => router.push({ pathname: "/habit/[id]", params: { id: habit.id } })}
									onAssignCategory={(categoryId) => handleAssignCategory(habit.id, categoryId)}
									onToggleTag={(tagId) => handleToggleTag(habit.id, tagId)}
								/>
							);
						})}
					</View>
				)}
			</ScrollView>

			<EditHabitModal
				habit={editingHabit}
				visible={!!editingHabit}
				onClose={() => setEditingHabit(null)}
				onSave={handleSaveEdit}
			/>
		</SafeAreaView>
	);
}
