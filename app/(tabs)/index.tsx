import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	ScrollView,
	TextInput,
	TouchableOpacity,
	ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Plus, Target } from "lucide-react-native";
import { supabase } from "../../lib/supabase";
import { useHabits } from "../../hooks/useHabits";
import Header from "../../components/layout/Header";
import WeeklyCalendar from "../../components/layout/WeeklyCalendar";
import HabitCard from "../../components/habits/HabitCard";
import EmptyState from "../../components/ui/EmptyState";

export default function TodayActive() {
	const [userName, setUserName] = useState("User");
	const [selectedDate, setSelectedDate] = useState("13");

	const { habits, loading: dbLoading } = useHabits();
	const [authLoading, setAuthLoading] = useState(true);

	useEffect(() => {
		async function getUserProfile() {
			const {
				data: { user },
			} = await supabase.auth.getUser();
			if (user?.user_metadata?.full_name) {
				setUserName(user.user_metadata.full_name);
			}
			setAuthLoading(false);
		}
		getUserProfile();
	}, []);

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
				<Header userName={userName} streak={14} />

				<View className="bg-white border border-slate-100 rounded-3xl p-5 mb-8 shadow-sm">
					<View className="flex-row justify-between items-end mb-3">
						<View>
							<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700 text-base">
								Daily Progress
							</Text>
							<Text style={{ fontFamily: "PoppinsRegular" }} className="text-sm text-slate-400">
								0 of {habits.length} habits completed
							</Text>
						</View>
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-teal-600">
							0%
						</Text>
					</View>
					<View className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
						<View className="bg-teal-500 h-full w-[0%] rounded-full" />
					</View>
				</View>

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
					/>
				</View>

				{habits.length === 0 ? (
					<EmptyState
						icon={<Target size={40} color="#0d9488" />}
						title="No habits yet"
						description="Click the + button below to create your very first habit and start your journey!"
					/>
				) : (
					<View className="flex-row flex-wrap justify-between">
						{habits.map((habit) => (
							<HabitCard key={habit.id} title={habit.title} metadata={habit.metadata} />
						))}
					</View>
				)}
			</ScrollView>
		</SafeAreaView>
	);
}
