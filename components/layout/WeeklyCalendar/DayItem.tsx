import React from "react";
import { Text, TouchableOpacity } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

interface DayItemProps {
	item: { day: string; num: string; display: string };
	isActive: boolean;
	onPress: () => void;
}

export default function DayItem({ item, isActive, onPress }: DayItemProps) {
	const scale = useSharedValue(1);

	const animatedStyle = useAnimatedStyle(() => ({
		transform: [{ scale: scale.value }],
	}));

	const handlePress = () => {
		scale.value = withSpring(0.85, { damping: 10, stiffness: 300 }, () => {
			scale.value = withSpring(1, { damping: 10, stiffness: 300 });
		});
		onPress();
	};

	return (
		<Animated.View style={animatedStyle}>
			<TouchableOpacity
				onPress={handlePress}
				activeOpacity={1}
				className={`items-center py-3 px-1 rounded-2xl w-[46px] ${
					isActive ? "bg-teal-600" : "bg-white border border-slate-100"
				}`}
			>
				<Text
					style={{ fontFamily: "PoppinsRegular" }}
					className={`text-[11px] ${isActive ? "text-teal-100" : "text-slate-400"}`}
					numberOfLines={1}
				>
					{item.day}
				</Text>
				<Text
					style={{ fontFamily: "PoppinsBold" }}
					className={`text-lg mt-1 ${isActive ? "text-white" : "text-slate-800"}`}
				>
					{item.display}
				</Text>
			</TouchableOpacity>
		</Animated.View>
	);
}
