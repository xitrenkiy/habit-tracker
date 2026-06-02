import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Flame } from "lucide-react-native";

interface HeaderProps {
	userName: string;
	streak?: number;
	greeting?: string;
}

export default function Header({ userName, streak = 0, greeting = "Good Morning," }: HeaderProps) {
	return (
		<LinearGradient
			colors={["#ccfbf1", "#f0fdfa", "#f8fafc"]}
			start={{ x: 0, y: 0 }}
			end={{ x: 1, y: 1 }}
			className="rounded-3xl p-5 mb-8"
		>
			<View className="flex-row justify-between items-start">
				<View>
					<View className="flex-row items-center flex-wrap">
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xl text-teal-700">
							{greeting}
						</Text>
						{streak > 0 && (
							<View className="flex-row items-center bg-orange-100 px-2 py-1 rounded-lg ml-2">
								<Flame size={14} color="#ea580c" />
								<Text
									style={{ fontFamily: "PoppinsBold" }}
									className="text-xs text-orange-600 ml-1"
								>
									{streak} Days
								</Text>
							</View>
						)}
					</View>
					<Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800 mt-1">
						{userName}!
					</Text>
				</View>
				<View className="w-12 h-12 bg-white/60 rounded-full items-center justify-center">
					<Text className="text-2xl">👋</Text>
				</View>
			</View>
		</LinearGradient>
	);
}
