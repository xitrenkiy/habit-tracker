import React, { useState, useEffect } from "react";
import {
	View,
	Text,
	TouchableOpacity,
	Modal,
	Pressable,
	ScrollView,
	ActivityIndicator,
	KeyboardAvoidingView,
	Platform,
} from "react-native";
import { X } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { habitSchema } from "@/lib/schemas/AddHabitSchema";
import { getSuggestedIcons } from "@/constants/HabitIcons";
import TitleInput from "@/components/add-habit/TitleInput";
import FrequencyPicker from "@/components/add-habit/FrequencyPicker";
import IconColorPicker from "@/components/add-habit/IconColorPicker";
import ReminderPicker from "@/components/add-habit/ReminderPicker";
import { ensureNotificationsPermission } from "@/lib/reminders";
import { Habit } from "@/types/habit";

interface EditHabitModalProps {
	habit: Habit | null;
	visible: boolean;
	onClose: () => void;
	onSave: (id: string, data: Partial<Habit>) => Promise<void>;
}

export function EditHabitModal({ habit, visible, onClose, onSave }: EditHabitModalProps) {
	const insets = useSafeAreaInsets();
	const [title, setTitle] = useState("");
	const [frequency, setFrequency] = useState("daily");
	const [customDays, setCustomDays] = useState<string[]>([]);
	const [selectedIcon, setSelectedIcon] = useState("🎯");
	const [selectedColor, setSelectedColor] = useState("#0d9488");
	const [remindersEnabled, setRemindersEnabled] = useState(false);
	const [startTime, setStartTime] = useState("8:00 AM");
	const [endTime, setEndTime] = useState("6:00 PM");
	const [errors, setErrors] = useState<{ title?: string; customDays?: string }>({});
	const [submitting, setSubmitting] = useState(false);

	const suggestedIcons = getSuggestedIcons(title);

	useEffect(() => {
		if (habit) {
			setTitle(habit.title);
			setFrequency(habit.frequency);
			setCustomDays(habit.custom_days ?? []);
			setSelectedIcon(habit.icon ?? "🎯");
			setSelectedColor(habit.color ?? "#0d9488");
			setRemindersEnabled(habit.reminders_enabled ?? false);
			setStartTime(habit.reminder_start ?? "8:00 AM");
			setEndTime(habit.reminder_end ?? "6:00 PM");
			setErrors({});
		}
	}, [habit]);

	const handleTitleChange = (text: string) => {
		setTitle(text);
		if (text.trim()) setErrors((e) => ({ ...e, title: undefined }));
	};

	const handleToggleDay = (day: string) => {
		setCustomDays((prev) => {
			const next = prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day];
			if (next.length > 0) setErrors((e) => ({ ...e, customDays: undefined }));
			return next;
		});
	};

	const handleSave = async () => {
		if (!habit) return;
	
		const validation = habitSchema.safeParse({ title, frequency, customDays });
	
		if (!validation.success) {
			const fieldErrors: { title?: string; customDays?: string } = {};
			for (const err of validation.error.errors) {
				const field = err.path[0] as string;
				if (field === "title") fieldErrors.title = err.message;
				if (field === "customDays") fieldErrors.customDays = err.message;
			}
			setErrors(fieldErrors);
			return;
		}
	
		setErrors({});
		setSubmitting(true);

		if (remindersEnabled) {
			const hasPermission = await ensureNotificationsPermission();
			if (!hasPermission) {
				setSubmitting(false);
				setErrors({ title: "Notifications permission is required to enable reminders." });
				return;
			}
		}

		await onSave(habit.id, {
			title: validation.data.title,
			frequency: validation.data.frequency,
			custom_days: validation.data.customDays,
			icon: selectedIcon,
			color: selectedColor,
			reminders_enabled: remindersEnabled,
			reminder_start: remindersEnabled ? startTime : null,
			reminder_end: remindersEnabled ? endTime : null,
		});
		setSubmitting(false);
		onClose();
	};

	return (
		<Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={{ flex: 1 }}
			>
				<Pressable
					style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
					onPress={onClose}
				>
					<Pressable
						onPress={(e) => e.stopPropagation()}
						style={{
							backgroundColor: "#f8fafc",
							borderTopLeftRadius: 28,
							borderTopRightRadius: 28,
						}}
					>
						<View style={{ maxHeight: "95%" }}>
							<View
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
									alignItems: "center",
									padding: 24,
									paddingBottom: 16,
								}}
							>
								<Text style={{ fontFamily: "PoppinsBold", fontSize: 20, color: "#1e293b" }}>
									Edit Habit
								</Text>
								<TouchableOpacity
									onPress={onClose}
									hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
								>
									<X size={22} color="#94a3b8" />
								</TouchableOpacity>
							</View>

							<ScrollView
								showsVerticalScrollIndicator={false}
								contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
							>
								<TitleInput
									value={title}
									onChange={handleTitleChange}
									disabled={submitting}
									error={errors.title}
								/>

								<IconColorPicker
									selectedIcon={selectedIcon}
									selectedColor={selectedColor}
									suggestedIcons={suggestedIcons}
									onSelectIcon={setSelectedIcon}
									onSelectColor={setSelectedColor}
									disabled={submitting}
								/>

								<FrequencyPicker
									frequency={frequency}
									customDays={customDays}
									onSelectFrequency={setFrequency}
									onToggleDay={handleToggleDay}
									disabled={submitting}
									error={errors.customDays}
								/>

								<ReminderPicker
									enabled={remindersEnabled}
									startTime={startTime}
									endTime={endTime}
									onToggle={setRemindersEnabled}
									onStartTimeChange={setStartTime}
									onEndTimeChange={setEndTime}
									disabled={submitting}
								/>

								<TouchableOpacity
									onPress={handleSave}
									disabled={submitting}
									style={{
										backgroundColor: submitting ? "#99f6e4" : "#0d9488",
										padding: 16,
										borderRadius: 16,
										alignItems: "center",
									}}
								>
									{submitting ? (
										<ActivityIndicator color="#fff" />
									) : (
										<Text style={{ fontFamily: "PoppinsSemiBold", color: "#fff", fontSize: 16 }}>
											Save Changes
										</Text>
									)}
								</TouchableOpacity>
							</ScrollView>
						</View>
					</Pressable>
				</Pressable>
			</KeyboardAvoidingView>
		</Modal>
	);
}
