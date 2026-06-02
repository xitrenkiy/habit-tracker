import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useHabits } from "@/hooks/useHabits";
import { useMotivationQuote } from "@/hooks/useMotivationQuote";
import { getSuggestedIcons } from "@/constants/HabitIcons";
import { habitSchema } from "@/lib/schemas/AddHabitSchema";
import { useAppSettings } from "@/context/SettingsContext";
import { ensureNotificationsPermission } from "@/lib/reminders";
import {
	TitleInput,
	IconColorPicker,
	FrequencyPicker,
	ReminderPicker,
	MotivationQuote,
	CounterInput,
} from "@/components/add-habit";

export default function Add() {
	const router = useRouter();
	const { addHabit } = useHabits();
	const { quote, loading: quoteLoading, fetchQuote } = useMotivationQuote();
	const { settings } = useAppSettings();

	const [title, setTitle] = useState("");
	const [frequency, setFrequency] = useState("daily");
	const [customDays, setCustomDays] = useState<string[]>([]);
	const [selectedIcon, setSelectedIcon] = useState("🎯");
	const [selectedColor, setSelectedColor] = useState("#0d9488");
	const [remindersEnabled, setRemindersEnabled] = useState(false);
	const [startTime, setStartTime] = useState("8:00 AM");
	const [endTime, setEndTime] = useState("6:00 PM");
	const [quoteEnabled, setQuoteEnabled] = useState(false);
	const [targetCount, setTargetCount] = useState(1);
	const [submitting, setSubmitting] = useState(false);

	const [errors, setErrors] = useState<{ title?: string; customDays?: string }>({});

	const suggestedIcons = getSuggestedIcons(title);

	useEffect(() => {
		if (!title.trim()) {
			setSelectedIcon("🎯");
		} else if (suggestedIcons.length > 0) {
			setSelectedIcon(suggestedIcons[0]);
		}
	}, [title]);

	const handleToggleDay = (day: string) => {
		setCustomDays((prev) => {
			const next = prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day];
			if (next.length > 0) setErrors((e) => ({ ...e, customDays: undefined }));
			return next;
		});
	};

	const handleToggleQuote = (val: boolean) => {
		setQuoteEnabled(val);
		if (val && !quote) fetchQuote();
	};

	const handleTitleChange = (text: string) => {
		setTitle(text);
		if (text.trim()) setErrors((e) => ({ ...e, title: undefined }));
	};

	const handleCreate = async () => {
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

		const result = await addHabit({
			title: validation.data.title,
			frequency: validation.data.frequency,
			icon: selectedIcon,
			color: selectedColor,
			custom_days: validation.data.customDays,
			reminders_enabled: remindersEnabled,
			reminder_start: remindersEnabled ? startTime : null,
			reminder_end: remindersEnabled ? endTime : null,
			target_count: targetCount,
		});

		setSubmitting(false);

		if (result.success) {
			setTitle("");
			setFrequency("daily");
			setCustomDays([]);
			setSelectedIcon("🎯");
			setSelectedColor("#0d9488");
			setRemindersEnabled(false);
			setStartTime("8:00 AM");
			setEndTime("6:00 PM");
			setQuoteEnabled(false);
			setTargetCount(1);
			router.replace("/(tabs)");
		} else {
			setErrors({ title: result.error });
		}
	};

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
			>
				<Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800 mb-8">
					Create New Habit
				</Text>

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

				<CounterInput value={targetCount} onChange={setTargetCount} disabled={submitting} />

				<ReminderPicker
					enabled={remindersEnabled}
					startTime={startTime}
					endTime={endTime}
					onToggle={setRemindersEnabled}
					onStartTimeChange={setStartTime}
					onEndTimeChange={setEndTime}
					disabled={submitting}
				/>

				{settings.motivationNudges ? (
					<MotivationQuote
						enabled={quoteEnabled}
						quote={quote}
						loading={quoteLoading}
						onToggle={handleToggleQuote}
						onRefresh={fetchQuote}
						disabled={submitting}
					/>
				) : null}

				<TouchableOpacity
					onPress={handleCreate}
					disabled={submitting}
					className={`p-4 rounded-2xl items-center shadow-md ${
						submitting ? "bg-teal-300" : "bg-teal-600"
					}`}
				>
					{submitting ? (
						<ActivityIndicator color="#fff" />
					) : (
						<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-lg">
							Create Habit
						</Text>
					)}
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
}
