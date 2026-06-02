import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Flame, Trophy, CalendarDays, Trash2, Edit3 } from "lucide-react-native";
import { supabase } from "@/lib/supabase";
import { calculateHabitStats } from "@/utils/stats";
import { useHabits } from "@/hooks/useHabits";
import { EditHabitModal } from "@/components/edit-modal";
import { Habit } from "@/types/habit";
import { hexToRgba } from "@/utils/colors";
import HabitIcon from "@/components/habits/HabitCard/HabitIcon";

export default function HabitDetails() {
	const { id } = useLocalSearchParams();
	const router = useRouter();
	const { deleteHabit, updateHabit } = useHabits();

	const [habit, setHabit] = useState<Habit | null>(null);
	const [stats, setStats] = useState({ totalCompletions: 0, currentStreak: 0, bestStreak: 0 });
	const [loading, setLoading] = useState(true);
	const [editVisible, setEditVisible] = useState(false);

	async function fetchHabitData() {
		const { data: habitData, error: habitError } = await supabase
			.from("habits")
			.select("*")
			.eq("id", id)
			.single();

		if (habitError || !habitData) {
			setLoading(false);
			return;
		}

		const { data: logsData } = await supabase.from("habit_logs").select("*").eq("habit_id", id);

		const calculatedStats = calculateHabitStats(
			logsData || [],
			habitData.frequency,
			habitData.custom_days || [],
			habitData.created_at,
		);

		setHabit(habitData);
		setStats(calculatedStats);
		setLoading(false);
	}

	useEffect(() => {
		fetchHabitData();
	}, [id]);

	async function handleDelete() {
		if (!habit) return;
		await deleteHabit(habit.id);
		router.back();
	}

	async function handleSaveEdit(habitId: string, data: Partial<Habit>) {
		await updateHabit(habitId, data);
		const { data: updated } = await supabase.from("habits").select("*").eq("id", habitId).single();
		if (updated) setHabit(updated);
	}

	if (loading) {
		return (
			<View className="flex-1 justify-center items-center bg-slate-50">
				<ActivityIndicator size="large" color="#0d9488" />
			</View>
		);
	}

	if (!habit) {
		return (
			<View className="flex-1 justify-center items-center bg-slate-50">
				<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-500">
					Habit not found
				</Text>
			</View>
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
					onPress={() => setEditVisible(true)}
					className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
				>
					<Edit3 size={18} color="#0f172a" />
				</TouchableOpacity>
			</View>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
			>
				<View className="items-center mb-10">
					<View
						style={{ backgroundColor: hexToRgba(habit.color, 0.12) }}
						className="w-24 h-24 rounded-[32px] items-center justify-center mb-6"
					>
						<HabitIcon name={habit.icon} size={48} color={habit.color} />
					</View>
					<Text
						style={{ fontFamily: "PoppinsBold" }}
						className="text-3xl text-slate-800 text-center mb-2"
					>
						{habit.title}
					</Text>
					<Text
						style={{ fontFamily: "PoppinsRegular" }}
						className="text-base text-slate-400 capitalize"
					>
						{habit.frequency} • {habit.target_count} per day
					</Text>
				</View>

				<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-lg mb-4">
					Overview
				</Text>

				<View className="flex-row flex-wrap justify-between mb-8">
					<View className="w-[48%] bg-white p-5 rounded-3xl shadow-sm mb-4">
						<View className="w-10 h-10 bg-orange-100 rounded-full items-center justify-center mb-3">
							<Flame size={20} color="#ea580c" />
						</View>
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800 mb-1">
							{stats.currentStreak}
						</Text>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
							Current Streak
						</Text>
					</View>

					<View className="w-[48%] bg-white p-5 rounded-3xl shadow-sm mb-4">
						<View className="w-10 h-10 bg-amber-100 rounded-full items-center justify-center mb-3">
							<Trophy size={20} color="#d97706" />
						</View>
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800 mb-1">
							{stats.bestStreak}
						</Text>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
							Best Streak
						</Text>
					</View>

					<View className="w-full bg-white p-5 rounded-3xl shadow-sm flex-row items-center justify-between">
						<View>
							<View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center mb-3">
								<CalendarDays size={20} color="#2563eb" />
							</View>
							<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800 mb-1">
								{stats.totalCompletions}
							</Text>
							<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
								Total Completions
							</Text>
						</View>
						<View className="w-16 h-16 rounded-full border-4 border-slate-100 items-center justify-center">
							<Text style={{ fontFamily: "PoppinsBold" }} className="text-lg text-slate-800">
								{stats.totalCompletions}
							</Text>
						</View>
					</View>
				</View>

				<TouchableOpacity
					onPress={handleDelete}
					className="flex-row items-center justify-center bg-rose-50 p-4 rounded-2xl mt-4"
				>
					<Trash2 size={20} color="#e11d48" />
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-rose-600 text-base ml-2">
						Delete Habit
					</Text>
				</TouchableOpacity>
			</ScrollView>

			<EditHabitModal
				habit={habit}
				visible={editVisible}
				onClose={() => setEditVisible(false)}
				onSave={handleSaveEdit}
			/>
		</SafeAreaView>
	);
}
