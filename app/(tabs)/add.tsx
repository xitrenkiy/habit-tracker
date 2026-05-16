import React, { useState } from "react";
import {
	View,
	Text,
	TextInput,
	TouchableOpacity,
	Alert,
	ActivityIndicator,
	ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useHabits } from "../../hooks/useHabits";

export default function Add() {
	const router = useRouter();
	const { addHabit } = useHabits();

	const [title, setTitle] = useState("");
	const [frequency, setFrequency] = useState("daily");
	const [selectedColor, setSelectedColor] = useState("#0d9488");
	const [submitting, setSubmitting] = useState(false);

	const colors = ["#0d9488", "#059669", "#2563eb", "#ea580c", "#db2777", "#7c3aed"];

	const handleCreate = async () => {
		if (!title.trim()) {
			Alert.alert("Error", "Please enter a habit title");
			return;
		}

		setSubmitting(true);
		const result = await addHabit(title.trim(), frequency, selectedColor);
		setSubmitting(false);

		if (result.success) {
			setTitle("");
			setFrequency("daily");
			setSelectedColor("#0d9488");
			router.replace("/(tabs)");
		} else {
			Alert.alert("Database Error", result.error);
		}
	};

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			<ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24 }}>
				<Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800 mb-8">
					Create New Habit
				</Text>

				<View className="mb-6">
					<Text
						style={{ fontFamily: "PoppinsSemiBold" }}
						className="text-slate-600 text-sm mb-2 uppercase tracking-wider"
					>
						Title
					</Text>
					<TextInput
						style={{ fontFamily: "PoppinsRegular" }}
						className="border border-slate-200 p-4 rounded-2xl text-base bg-white text-slate-800 shadow-sm"
						placeholder="e.g., Meditate, Read, Gym"
						placeholderTextColor="#94a3b8"
						value={title}
						onChangeText={setTitle}
						editable={!submitting}
					/>
				</View>

				<View className="mb-6">
					<Text
						style={{ fontFamily: "PoppinsSemiBold" }}
						className="text-slate-600 text-sm mb-3 uppercase tracking-wider"
					>
						Color Theme
					</Text>
					<View className="flex-row justify-between">
						{colors.map((color) => {
							const isColorSelected = color === selectedColor;
							return (
								<TouchableOpacity
									key={color}
									onPress={() => setSelectedColor(color)}
									disabled={submitting}
									style={{ backgroundColor: color }}
									className="w-10 h-10 rounded-full items-center justify-center border border-black/5"
								>
									{isColorSelected && <View className="w-4 h-4 bg-white rounded-full" />}
								</TouchableOpacity>
							);
						})}
					</View>
				</View>

				<View className="mb-8">
					<Text
						style={{ fontFamily: "PoppinsSemiBold" }}
						className="text-slate-600 text-sm mb-3 uppercase tracking-wider"
					>
						Frequency
					</Text>
					<View className="flex-row bg-slate-200/60 p-1 rounded-2xl">
						<TouchableOpacity
							onPress={() => setFrequency("daily")}
							disabled={submitting}
							className={`flex-1 py-3 rounded-xl items-center ${frequency === "daily" ? "bg-white shadow-sm" : ""}`}
						>
							<Text
								style={{ fontFamily: frequency === "daily" ? "PoppinsSemiBold" : "PoppinsRegular" }}
								className={frequency === "daily" ? "text-slate-800" : "text-slate-500"}
							>
								Daily
							</Text>
						</TouchableOpacity>
						<TouchableOpacity
							onPress={() => setFrequency("weekly")}
							disabled={submitting}
							className={`flex-1 py-3 rounded-xl items-center ${frequency === "weekly" ? "bg-white shadow-sm" : ""}`}
						>
							<Text
								style={{
									fontFamily: frequency === "weekly" ? "PoppinsSemiBold" : "PoppinsRegular",
								}}
								className={frequency === "weekly" ? "text-slate-800" : "text-slate-500"}
							>
								Weekly
							</Text>
						</TouchableOpacity>
					</View>
				</View>

				<TouchableOpacity
					onPress={handleCreate}
					disabled={submitting}
					className={`p-4 rounded-2xl items-center mt-4 shadow-md ${submitting ? "bg-teal-300" : "bg-teal-600"}`}
				>
					{submitting ? (
						<ActivityIndicator color="#fff" />
					) : (
						<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-lg">
							Create Habit
						</Text>
					)}
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
}
