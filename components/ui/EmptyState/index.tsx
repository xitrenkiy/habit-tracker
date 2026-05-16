import React, { ReactNode } from "react";
import { View, Text } from "react-native";

interface EmptyStateProps {
	icon: ReactNode;
	title: string;
	description: string;
}

export default function EmptyState({ icon, title, description }: EmptyStateProps) {
	return (
		<View className="items-center justify-center py-10">
			<View className="w-20 h-20 bg-teal-50 rounded-full items-center justify-center mb-4">
				{icon}
			</View>
			<Text style={{ fontFamily: "PoppinsBold" }} className="text-xl text-slate-800 mb-2">
				{title}
			</Text>
			<Text
				style={{ fontFamily: "PoppinsRegular" }}
				className="text-sm text-slate-400 text-center px-4"
			>
				{description}
			</Text>
		</View>
	);
}
