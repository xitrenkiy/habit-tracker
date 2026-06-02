import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, Modal, Pressable } from "react-native";
import { ChevronDown } from "lucide-react-native";

interface ReminderPickerProps {
	enabled: boolean;
	startTime: string;
	endTime: string;
	onToggle: (val: boolean) => void;
	onStartTimeChange: (time: string) => void;
	onEndTimeChange: (time: string) => void;
	disabled?: boolean;
}

const TIMES = [
	"6:00 AM",
	"7:00 AM",
	"8:00 AM",
	"9:00 AM",
	"10:00 AM",
	"12:00 PM",
	"2:00 PM",
	"4:00 PM",
	"6:00 PM",
	"8:00 PM",
	"10:00 PM",
];

export default function ReminderPicker({
	enabled,
	startTime,
	endTime,
	onToggle,
	onStartTimeChange,
	onEndTimeChange,
	disabled,
}: ReminderPickerProps) {
	const [pickerTarget, setPickerTarget] = useState<"start" | "end" | null>(null);
	const selectedTime = pickerTarget === "start" ? startTime : endTime;

	const handleSelectTime = (time: string) => {
		if (pickerTarget === "start") onStartTimeChange(time);
		if (pickerTarget === "end") onEndTimeChange(time);
		setPickerTarget(null);
	};

	return (
		<View className="mb-6">
			<View className="flex-row justify-between items-center mb-3">
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className="text-slate-600 text-sm uppercase tracking-wider"
				>
					Reminders
				</Text>
				<Switch
					value={enabled}
					onValueChange={onToggle}
					trackColor={{ false: "#e2e8f0", true: "#0d9488" }}
					thumbColor="#ffffff"
					disabled={disabled}
				/>
			</View>

			{enabled && (
				<View className="flex-row items-center gap-3">
					<TouchableOpacity
						onPress={() => setPickerTarget("start")}
						disabled={disabled}
						className="flex-1 flex-row items-center bg-white border border-slate-200 rounded-2xl px-4 py-3"
					>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="flex-1 text-slate-800">
							{startTime}
						</Text>
						<ChevronDown size={16} color="#94a3b8" />
					</TouchableOpacity>
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400">
						to
					</Text>
					<TouchableOpacity
						onPress={() => setPickerTarget("end")}
						disabled={disabled}
						className="flex-1 flex-row items-center bg-white border border-slate-200 rounded-2xl px-4 py-3"
					>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="flex-1 text-slate-800">
							{endTime}
						</Text>
						<ChevronDown size={16} color="#94a3b8" />
					</TouchableOpacity>
				</View>
			)}

			<Modal
				visible={!!pickerTarget}
				transparent
				animationType="slide"
				onRequestClose={() => setPickerTarget(null)}
			>
				<Pressable
					style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
					onPress={() => setPickerTarget(null)}
				>
					<Pressable onPress={(event) => event.stopPropagation()}>
						<View className="bg-white rounded-t-[28px] px-6 pt-4 pb-8">
							<View className="w-9 h-1 bg-slate-200 rounded-full self-center mb-5" />
							<Text style={{ fontFamily: "PoppinsBold" }} className="text-lg text-slate-800 mb-4">
								Choose {pickerTarget === "start" ? "start" : "end"} time
							</Text>
							<View className="bg-slate-50 rounded-3xl overflow-hidden">
								{TIMES.map((time, index) => (
									<TouchableOpacity
										key={time}
										onPress={() => handleSelectTime(time)}
										className="flex-row items-center justify-between px-5 py-4"
										style={{
											borderBottomWidth: index < TIMES.length - 1 ? 1 : 0,
											borderBottomColor: "#f1f5f9",
										}}
									>
										<Text
											style={{ fontFamily: "PoppinsSemiBold" }}
											className={time === selectedTime ? "text-teal-600" : "text-slate-700"}
										>
											{time}
										</Text>
										{time === selectedTime ? (
											<View className="w-2.5 h-2.5 bg-teal-600 rounded-full" />
										) : null}
									</TouchableOpacity>
								))}
							</View>
						</View>
					</Pressable>
				</Pressable>
			</Modal>
		</View>
	);
}
