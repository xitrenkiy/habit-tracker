import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
	ArrowLeft,
	CheckCircle2,
	FolderOpen,
	FolderX,
	ListChecks,
	Percent,
	Repeat,
	Trash2,
} from "lucide-react-native";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { useCategories } from "@/hooks/useCategories";
import { useHabits } from "@/hooks/useHabits";
import { useTags } from "@/hooks/useTags";
import CategoryIcon from "@/components/categories/CategoryIcon";
import HabitCard from "@/components/habits/HabitCard";
import EmptyState from "@/components/ui/EmptyState";
import { EditHabitModal } from "@/components/edit-modal";
import { getTodayString } from "@/utils/date";
import { Habit, HabitLog } from "@/types/habit";

dayjs.extend(utc);

interface StatCardProps {
	label: string;
	value: string | number;
	accentClassName: string;
	icon: React.ReactNode;
}

function StatCard({ label, value, accentClassName, icon }: StatCardProps) {
	return (
		<View className="w-[48%] bg-white p-5 rounded-3xl border border-slate-100 mb-4">
			<View className={`w-10 h-10 rounded-full items-center justify-center mb-3 ${accentClassName}`}>
				{icon}
			</View>
			<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800 mb-1">
				{value}
			</Text>
			<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
				{label}
			</Text>
		</View>
	);
}

export default function CategoryDetails() {
	const { id } = useLocalSearchParams();
	const router = useRouter();
	const categoryId = Array.isArray(id) ? id[0] : id;
	const today = getTodayString();

	const { categories, loading: categoriesLoading, deleteCategory } = useCategories();
	const {
		habits,
		loading: habitsLoading,
		fetchLogsForDate,
		toggleHabitComplete,
		updateHabit,
		deleteHabit,
	} = useHabits();
	const { tags, getTagIdsForHabit, toggleHabitTag } = useTags();
	const [logs, setLogs] = useState<HabitLog[]>([]);
	const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

	const category = categories.find((item) => item.id === categoryId);
	const categoryHabits = useMemo(
		() => habits.filter((habit) => habit.category_id === categoryId),
		[habits, categoryId],
	);

	async function loadLogs() {
		const data = await fetchLogsForDate(today);
		setLogs(data);
	}

	useFocusEffect(
		useCallback(() => {
			loadLogs();
		}, [today]),
	);

	useEffect(() => {
		loadLogs();
	}, [categoryHabits.length, today]);

	const completedToday = categoryHabits.filter((habit) =>
		logs.some((log) => log.habit_id === habit.id && log.status),
	).length;
	const progressPercent =
		categoryHabits.length > 0 ? Math.round((completedToday / categoryHabits.length) * 100) : 0;
	const dailyCount = categoryHabits.filter((habit) => habit.frequency === "daily").length;
	const customCount = categoryHabits.filter((habit) => habit.frequency === "custom").length;

	async function handleToggle(habitId: string) {
		const current = logs.find((log) => log.habit_id === habitId);
		await toggleHabitComplete(habitId, today, current?.status ?? false);
		await loadLogs();
	}

	async function handleSaveEdit(habitId: string, data: Partial<Habit>) {
		await updateHabit(habitId, data);
	}

	async function handleToggleTag(habitId: string, tagId: string) {
		await toggleHabitTag(habitId, tagId);
	}

	function handleRemoveFromCategory(habit: Habit) {
		Alert.alert(
			"Remove from Category",
			`Remove "${habit.title}" from "${category?.name ?? "this category"}"?`,
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Remove",
					style: "destructive",
					onPress: () => updateHabit(habit.id, { category_id: null }),
				},
			],
		);
	}

	function handleDeleteCategory() {
		if (!category || !categoryId) return;

		Alert.alert(
			"Delete Category",
			`Delete "${category.name}"? Habits in this category won't be deleted.`,
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Delete",
					style: "destructive",
					onPress: async () => {
						await deleteCategory(categoryId);
						router.back();
					},
				},
			],
		);
	}

	if (categoriesLoading || habitsLoading) {
		return (
			<View className="flex-1 justify-center items-center bg-slate-50">
				<ActivityIndicator size="large" color="#0d9488" />
			</View>
		);
	}

	if (!category) {
		return (
			<SafeAreaView className="flex-1 bg-slate-50">
				<View className="flex-row items-center px-6 py-4">
					<TouchableOpacity
						onPress={() => router.back()}
						className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
					>
						<ArrowLeft size={20} color="#0f172a" />
					</TouchableOpacity>
				</View>
				<View className="flex-1 justify-center items-center px-8">
					<EmptyState
						icon={<FolderX size={40} color="#0d9488" />}
						title="Category not found"
						description="It may have been deleted or is no longer available."
					/>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			<View className="flex-row items-center justify-between px-6 py-4">
				<TouchableOpacity
					onPress={() => router.back()}
					className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
				>
					<ArrowLeft size={20} color="#0f172a" />
				</TouchableOpacity>
				<TouchableOpacity
					onPress={handleDeleteCategory}
					className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
				>
					<Trash2 size={18} color="#e11d48" />
				</TouchableOpacity>
			</View>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
			>
				<View className="bg-white rounded-3xl p-6 border border-slate-100 mb-8">
					<View className="flex-row items-center mb-5">
						<View className="w-16 h-16 bg-teal-50 rounded-3xl items-center justify-center mr-4">
							<CategoryIcon name={category.icon} size={32} color="#0d9488" />
						</View>
						<View className="flex-1">
							<Text
								style={{ fontFamily: "PoppinsBold" }}
								className="text-2xl text-slate-800"
								numberOfLines={2}
							>
								{category.name}
							</Text>
							<Text style={{ fontFamily: "PoppinsRegular" }} className="text-sm text-slate-400">
								Created {dayjs.utc(category.created_at).format("MMM D, YYYY")}
							</Text>
						</View>
					</View>

					<View className="h-3 bg-slate-100 rounded-full overflow-hidden mb-3">
						<View className="h-full bg-teal-500 rounded-full" style={{ width: `${progressPercent}%` }} />
					</View>
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
						{completedToday} of {categoryHabits.length} habits completed today
					</Text>
				</View>

				<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-lg mb-4">
					Overview
				</Text>
				<View className="flex-row flex-wrap justify-between mb-4">
					<StatCard
						label="Habits"
						value={categoryHabits.length}
						accentClassName="bg-teal-50"
						icon={<ListChecks size={20} color="#0d9488" />}
					/>
					<StatCard
						label="Completed Today"
						value={completedToday}
						accentClassName="bg-emerald-50"
						icon={<CheckCircle2 size={20} color="#059669" />}
					/>
					<StatCard
						label="Today Progress"
						value={`${progressPercent}%`}
						accentClassName="bg-blue-50"
						icon={<Percent size={20} color="#2563eb" />}
					/>
					<StatCard
						label="Daily / Custom"
						value={`${dailyCount}/${customCount}`}
						accentClassName="bg-violet-50"
						icon={<Repeat size={20} color="#7c3aed" />}
					/>
				</View>

				<View className="flex-row items-center justify-between mb-4">
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-lg">
						Habits
					</Text>
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-sm">
						{categoryHabits.length} total
					</Text>
				</View>

				{categoryHabits.length === 0 ? (
					<EmptyState
						icon={<FolderOpen size={40} color="#0d9488" />}
						title="No habits here"
						description="Assign habits to this category from a habit card menu."
					/>
				) : (
					<View className="flex-row flex-wrap justify-between">
						{categoryHabits.map((habit) => {
							const log = logs.find((item) => item.habit_id === habit.id);
							return (
								<HabitCard
									key={habit.id}
									title={habit.title}
									icon={habit.icon}
									color={habit.color}
									isCompleted={log?.status ?? false}
									currentCount={log?.count ?? 0}
									targetCount={habit.target_count ?? 1}
									categoryId={habit.category_id}
									categories={categories}
									tags={tags}
									selectedTagIds={getTagIdsForHabit(habit.id)}
									onToggle={() => handleToggle(habit.id)}
									onPress={() => router.push({ pathname: "/habit/[id]", params: { id: habit.id } })}
									onEdit={() => setEditingHabit(habit)}
									onDelete={async () => {
										await deleteHabit(habit.id);
										await loadLogs();
									}}
									onStats={() => router.push({ pathname: "/habit/[id]", params: { id: habit.id } })}
									onAssignCategory={(nextCategoryId) =>
										updateHabit(habit.id, { category_id: nextCategoryId })
									}
									onRemoveCategory={() => handleRemoveFromCategory(habit)}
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
