import React from "react";
import { View, Text } from "react-native";
import DayItem from "./DayItem";

interface WeeklyCalendarProps {
	selectedDate: string;
	onSelectDate: (date: string) => void;
}

const weekDays = [
	{ day: "Mon", num: "12" },
	{ day: "Tue", num: "13" },
	{ day: "Wed", num: "14" },
	{ day: "Thu", num: "15" },
	{ day: "Fri", num: "16" },
	{ day: "Sat", num: "17" },
	{ day: "Sun", num: "18" },
];

export default function WeeklyCalendar({ selectedDate, onSelectDate }: WeeklyCalendarProps) {
	return (
		<View className="mb-8">
			<View className="flex-row justify-between items-center mb-4">
				<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700 text-lg">
					Mon 12 - Sun 18
				</Text>
			</View>
			<View className="flex-row justify-between">
				{weekDays.map((item, index) => (
					<DayItem
						key={index}
						item={item}
						isActive={item.num === selectedDate}
						onPress={() => onSelectDate(item.num)}
					/>
				))}
			</View>
		</View>
	);
}