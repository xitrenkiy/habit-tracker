import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
	title: string;
	metadata?: {
		color?: string;
	};
}

export default function HabitCard({ title, metadata }: Props) {
	const cardColor = metadata?.color || "#0d9488";

	return (
		<View
			style={[styles.card, { borderColor: cardColor + "20" }]}
			className="w-[48%] bg-white border rounded-3xl p-4 mb-4 shadow-sm"
		>
			<View
				style={{ backgroundColor: cardColor + "15" }}
				className="w-10 h-10 rounded-2xl items-center justify-center mb-3"
			>
				<View style={{ backgroundColor: cardColor }} className="w-2 h-2 rounded-full" />
			</View>
			<Text
				style={{ fontFamily: "PoppinsSemiBold" }}
				className="text-slate-800 text-base mb-1"
				numberOfLines={1}
			>
				{title}
			</Text>
			<Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-xs">
				0% completed
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		shadowColor: "#0f172a",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.02,
		shadowRadius: 4,
	},
});
