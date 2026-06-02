import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { DAYS, DAY_KEYS } from "@/utils/date";

interface FrequencyPickerProps {
	frequency: string;
	customDays: string[];
	onSelectFrequency: (f: string) => void;
	onToggleDay: (day: string) => void;
	disabled?: boolean;
	error?: string;
}

export default function FrequencyPicker({
	frequency,
	customDays,
	onSelectFrequency,
	onToggleDay,
	disabled,
	error,
}: FrequencyPickerProps) {
	return (
		<View className="mb-6">
			<Text
				style={{ fontFamily: "PoppinsSemiBold" }}
				className="text-slate-600 text-sm mb-3 uppercase tracking-wider"
			>
				Frequency
			</Text>

			<View className="flex-row bg-slate-200/60 p-1 rounded-2xl mb-3">
				{["daily", "custom"].map((f) => (
					<TouchableOpacity
						key={f}
						onPress={() => onSelectFrequency(f)}
						disabled={disabled}
						className={`flex-1 py-3 rounded-xl items-center ${
							frequency === f ? "bg-white shadow-sm" : ""
						}`}
					>
						<Text
							style={{
								fontFamily: frequency === f ? "PoppinsSemiBold" : "PoppinsRegular",
							}}
							className={frequency === f ? "text-slate-800" : "text-slate-500"}
						>
							{f.charAt(0).toUpperCase() + f.slice(1)}
						</Text>
					</TouchableOpacity>
				))}
			</View>

			{frequency === "custom" && (
				<>
					<View className="flex-row justify-between mt-1">
						{DAYS.map((day, index) => {
							const key = DAY_KEYS[index];
							const isSelected = customDays.includes(key);
							return (
								<TouchableOpacity
									key={`${key}-${index}`}
									onPress={() => onToggleDay(key)}
									disabled={disabled}
									className={`w-10 h-10 rounded-full items-center justify-center ${
										isSelected ? "bg-teal-600" : error ? "bg-red-50" : "bg-slate-100"
									}`}
								>
									<Text
										style={{ fontFamily: "PoppinsSemiBold" }}
										className={`text-sm ${isSelected ? "text-white" : error ? "text-red-300" : "text-slate-500"}`}
									>
										{day}
									</Text>
								</TouchableOpacity>
							);
						})}
					</View>
					{error && (
						<Text
							style={{ fontFamily: "PoppinsRegular" }}
							className="text-red-400 text-xs mt-2 ml-1"
						>
							{error}
						</Text>
					)}
				</>
			)}
		</View>
	);
}
