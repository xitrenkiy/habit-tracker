import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { hexToRgba } from "@/utils/colors";

interface ProgressCircleProps {
	current: number;
	target: number;
	color: string;
}

export default function ProgressCircle({ current, target, color }: ProgressCircleProps) {
	const size = 36;
	const strokeWidth = 3;
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const progress = target > 0 ? Math.min(current / target, 1) : 0;
	const strokeDashoffset = circumference * (1 - progress);
	const isCompleted = current >= target;

	return (
		<View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
			<Svg width={size} height={size} style={{ position: "absolute" }}>
				<Circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke={hexToRgba(color, 0.15)}
					strokeWidth={strokeWidth}
					fill="none"
				/>
				<Circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke={isCompleted ? color : hexToRgba(color, 0.7)}
					strokeWidth={strokeWidth}
					fill="none"
					strokeDasharray={circumference}
					strokeDashoffset={strokeDashoffset}
					strokeLinecap="round"
					rotation="-90"
					origin={`${size / 2}, ${size / 2}`}
				/>
			</Svg>
			{target > 1 ? (
				<Text style={{ fontFamily: "PoppinsBold", fontSize: 8, color: isCompleted ? color : "#94a3b8" }}>
					{current}/{target}
				</Text>
			) : isCompleted ? (
				<Text style={{ fontSize: 14, color }}>✓</Text>
			) : null}
		</View>
	);
}
