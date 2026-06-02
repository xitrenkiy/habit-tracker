import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import DayItem from "./DayItem";

import { getWeekDays, formatWeekRange, isFuture } from "@/utils/date";

interface WeeklyCalendarProps {
	selectedDate: string;
	onSelectDate: (date: string) => void;
}

export default function WeeklyCalendar({ selectedDate, onSelectDate }: WeeklyCalendarProps) {
	const [weekOffset, setWeekOffset] = useState(0);
	const weekDays = getWeekDays(weekOffset);

	return (
		<View className="mb-8">
			<View className="flex-row justify-between items-center mb-4">
				<TouchableOpacity
					onPress={() => setWeekOffset((p) => p - 1)}
					hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
				>
					<ChevronLeft size={20} color="#94a3b8" />
				</TouchableOpacity>
				<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700 text-base">
					{formatWeekRange(weekDays[0].num, weekDays[6].num)}
				</Text>
				<TouchableOpacity
					onPress={() => setWeekOffset((p) => p + 1)}
					disabled={isFuture(weekDays[6].num)}
					hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
				>
					<ChevronRight size={20} color={isFuture(weekDays[6].num) ? "#e2e8f0" : "#94a3b8"} />
				</TouchableOpacity>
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
