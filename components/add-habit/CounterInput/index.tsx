import React from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { Minus, Plus } from "lucide-react-native";

interface CounterInputProps {
	value: number;
	onChange: (val: number) => void;
	disabled?: boolean;
}

export default function CounterInput({ value, onChange, disabled }: CounterInputProps) {
	const isEnabled = value > 1;

	const handleToggle = (val: boolean) => {
		onChange(val ? 2 : 1);
	};

	return (
		<View className="mb-6">
			<View className="flex-row justify-between items-center mb-3">
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className="text-slate-600 text-sm uppercase tracking-wider"
				>
					Daily Target
				</Text>
				<Switch
					value={isEnabled}
					onValueChange={handleToggle}
					trackColor={{ false: "#e2e8f0", true: "#0d9488" }}
					thumbColor="#ffffff"
					disabled={disabled}
				/>
			</View>

			{isEnabled && (
				<View className="flex-row items-center bg-white border border-slate-200 rounded-2xl p-2">
					<TouchableOpacity
						onPress={() => onChange(Math.max(2, value - 1))}
						disabled={disabled || value <= 2}
						className={`w-10 h-10 rounded-xl items-center justify-center ${
							value <= 2 ? "bg-slate-100" : "bg-teal-50"
						}`}
					>
						<Minus size={18} color={value <= 2 ? "#cbd5e1" : "#0d9488"} />
					</TouchableOpacity>

					<View className="flex-1 items-center">
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800">
							{value}
						</Text>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
							times per day
						</Text>
					</View>

					<TouchableOpacity
						onPress={() => onChange(Math.min(100, value + 1))}
						disabled={disabled || value >= 100}
						className={`w-10 h-10 rounded-xl items-center justify-center ${
							value >= 100 ? "bg-slate-100" : "bg-teal-50"
						}`}
					>
						<Plus size={18} color={value >= 100 ? "#cbd5e1" : "#0d9488"} />
					</TouchableOpacity>
				</View>
			)}
		</View>
	);
}