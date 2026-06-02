import React from "react";
import { View, Text, TextInput } from "react-native";

interface TitleInputProps {
	value: string;
	onChange: (text: string) => void;
	disabled?: boolean;
	error?: string;
}

export default function TitleInput({ value, onChange, disabled, error }: TitleInputProps) {
	return (
		<View className="mb-6">
			<Text
				style={{ fontFamily: "PoppinsSemiBold" }}
				className="text-slate-600 text-sm mb-2 uppercase tracking-wider"
			>
				Title
			</Text>
			<TextInput
				style={{ fontFamily: "PoppinsRegular" }}
				className={`p-4 rounded-2xl text-base bg-white text-slate-800 border ${
					error ? "border-red-400" : "border-slate-200"
				}`}
				placeholder="e.g., Meditate, Read, Gym"
				placeholderTextColor="#94a3b8"
				value={value}
				onChangeText={onChange}
				editable={!disabled}
			/>
			{error && (
				<Text
					style={{ fontFamily: "PoppinsRegular" }}
					className="text-red-400 text-xs mt-1 ml-1"
				>
					{error}
				</Text>
			)}
		</View>
	);
}