import React, { useEffect } from "react";
import { View, Text } from "react-native";
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withSpring,
	withTiming,
} from "react-native-reanimated";

interface DailyProgressProps {
	completedCount: number;
	totalCount: number;
}

export default function DailyProgress({ completedCount, totalCount }: DailyProgressProps) {
	const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
	const progressWidth = useSharedValue(0);

	useEffect(() => {
		progressWidth.value = withTiming(progressPercent, {
			duration: 250,
		});
	}, [progressPercent]);

	const animatedStyle = useAnimatedStyle(() => ({
		width: `${progressWidth.value}%`,
	}));

	return (
		<View className="bg-white border border-slate-100 rounded-3xl p-5 mb-8">
			<View className="flex-row justify-between items-end mb-3">
				<View>
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700 text-base">
						Daily Progress
					</Text>
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-sm text-slate-400">
						{completedCount} of {totalCount} habits completed
					</Text>
				</View>
				<Animated.Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-teal-600">
					{progressPercent}%
				</Animated.Text>
			</View>
			<View className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
				<Animated.View className="bg-teal-500 h-full rounded-full" style={animatedStyle} />
			</View>
		</View>
	);
}
