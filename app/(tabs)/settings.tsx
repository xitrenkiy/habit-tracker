import React, { useEffect, useMemo, useState } from "react";
import {
	View,
	Text,
	TouchableOpacity,
	Alert,
	ScrollView,
	Switch,
	ActivityIndicator,
	Modal,
	Pressable,
	TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/lib/supabase";
import {
	Bell,
	CalendarClock,
	ChevronRight,
	Database,
	FolderArchive,
	Info,
	LayoutGrid,
	LogOut,
	RefreshCw,
	ShieldCheck,
	Sparkles,
	Tag,
	Target,
	Trash2,
	UserRound,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHabits } from "@/hooks/useHabits";
import { useCategories } from "@/hooks/useCategories";
import { useTags } from "@/hooks/useTags";
import { useAppSettings } from "@/context/SettingsContext";

interface ProfileState {
	name: string;
	email: string;
	joinedAt: string;
}

interface StatCardProps {
	label: string;
	value: string | number;
	icon: React.ReactNode;
	accentClassName: string;
}

interface SettingsSectionProps {
	title: string;
	children: React.ReactNode;
}

interface SettingsRowProps {
	icon: React.ReactNode;
	title: string;
	subtitle?: string;
	onPress?: () => void;
	right?: React.ReactNode;
	danger?: boolean;
}

const TAG_COLORS = ["#0d9488", "#7c3aed", "#2563eb", "#d97706", "#e11d48", "#16a34a"];

function StatCard({ label, value, icon, accentClassName }: StatCardProps) {
	return (
		<View className="w-[48%] bg-white border border-slate-100 rounded-3xl p-5 mb-4">
			<View className={`w-10 h-10 rounded-full items-center justify-center mb-3 ${accentClassName}`}>
				{icon}
			</View>
			<Text style={{ fontFamily: "PoppinsBold" }} className="text-2xl text-slate-800 mb-1">
				{value}
			</Text>
			<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
				{label}
			</Text>
		</View>
	);
}

function SettingsSection({ title, children }: SettingsSectionProps) {
	return (
		<View className="mb-7">
			<Text
				style={{ fontFamily: "PoppinsSemiBold" }}
				className="text-slate-500 text-xs uppercase tracking-wider mb-3"
			>
				{title}
			</Text>
			<View className="bg-white border border-slate-100 rounded-3xl overflow-hidden">{children}</View>
		</View>
	);
}

function SettingsRow({ icon, title, subtitle, onPress, right, danger }: SettingsRowProps) {
	const content = (
		<>
			<View className="w-10 h-10 rounded-2xl bg-slate-50 items-center justify-center mr-3">
				{icon}
			</View>
			<View className="flex-1">
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className={`text-base ${danger ? "text-rose-600" : "text-slate-800"}`}
				>
					{title}
				</Text>
				{subtitle ? (
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400 mt-0.5">
						{subtitle}
					</Text>
				) : null}
			</View>
			{right ?? (onPress ? <ChevronRight size={18} color="#cbd5e1" /> : null)}
		</>
	);

	if (onPress) {
		return (
			<TouchableOpacity onPress={onPress} activeOpacity={0.7} className="flex-row items-center p-4">
				{content}
			</TouchableOpacity>
		);
	}

	return <View className="flex-row items-center p-4">{content}</View>;
}

function Divider() {
	return <View className="h-px bg-slate-100 ml-[68px]" />;
}

function TagFormModal({
	visible,
	onClose,
	onSave,
}: {
	visible: boolean;
	onClose: () => void;
	onSave: (name: string, color: string) => Promise<void>;
}) {
	const [name, setName] = useState("");
	const [color, setColor] = useState(TAG_COLORS[0]);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (visible) {
			setName("");
			setColor(TAG_COLORS[0]);
			setError("");
		}
	}, [visible]);

	const handleSave = async () => {
		if (!name.trim()) {
			setError("Tag name is required");
			return;
		}

		setSubmitting(true);
		await onSave(name.trim(), color);
		setSubmitting(false);
		onClose();
	};

	return (
		<Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
			<Pressable
				style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
				onPress={onClose}
			>
				<Pressable onPress={(event) => event.stopPropagation()}>
					<View className="bg-white rounded-t-[28px] p-6 pb-8">
						<View className="w-9 h-1 bg-slate-200 rounded-full self-center mb-5" />
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-xl text-slate-800 mb-5">
							New Tag
						</Text>

						<Text
							style={{ fontFamily: "PoppinsSemiBold" }}
							className="text-slate-500 text-xs uppercase tracking-wider mb-2"
						>
							Name
						</Text>
						<TextInput
							value={name}
							onChangeText={(text) => {
								setName(text);
								setError("");
							}}
							placeholder="e.g. Focus, Home, Urgent"
							placeholderTextColor="#94a3b8"
							style={{ fontFamily: "PoppinsRegular" }}
							className={`bg-slate-50 border rounded-2xl p-4 text-slate-800 ${
								error ? "border-rose-300" : "border-slate-100"
							}`}
						/>
						{error ? (
							<Text style={{ fontFamily: "PoppinsRegular" }} className="text-rose-500 text-xs mt-2 ml-1">
								{error}
							</Text>
						) : null}

						<Text
							style={{ fontFamily: "PoppinsSemiBold" }}
							className="text-slate-500 text-xs uppercase tracking-wider mt-5 mb-3"
						>
							Color
						</Text>
						<View className="flex-row gap-3 mb-6">
							{TAG_COLORS.map((item) => (
								<TouchableOpacity
									key={item}
									onPress={() => setColor(item)}
									style={{ backgroundColor: item }}
									className="w-9 h-9 rounded-full items-center justify-center"
								>
									{color === item ? <View className="w-3 h-3 rounded-full bg-white" /> : null}
								</TouchableOpacity>
							))}
						</View>

						<TouchableOpacity
							onPress={handleSave}
							disabled={submitting}
							className={`p-4 rounded-2xl items-center ${submitting ? "bg-teal-300" : "bg-teal-600"}`}
						>
							{submitting ? (
								<ActivityIndicator color="#fff" />
							) : (
								<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-base">
									Create Tag
								</Text>
							)}
						</TouchableOpacity>
					</View>
				</Pressable>
			</Pressable>
		</Modal>
	);
}

export default function Settings() {
	const router = useRouter();
	const { habits, loading: habitsLoading, refetch } = useHabits();
	const { categories, loading: categoriesLoading, refetch: refetchCategories } = useCategories();
	const { tags, habitTags, loading: tagsLoading, refetch: refetchTags, addTag, deleteTag } = useTags();
	const { settings, setSetting } = useAppSettings();
	const [profile, setProfile] = useState<ProfileState>({
		name: "Habit Builder",
		email: "No email",
		joinedAt: "Recently",
	});
	const [refreshing, setRefreshing] = useState(false);
	const [tagModalVisible, setTagModalVisible] = useState(false);

	useEffect(() => {
		loadProfile();
	}, []);

	const habitStats = useMemo(() => {
		const reminders = habits.filter((habit) => habit.reminders_enabled).length;
		const customPlans = habits.filter((habit) => habit.frequency === "custom").length;
		const uncategorized = habits.filter((habit) => !habit.category_id).length;

		return { reminders, customPlans, uncategorized };
	}, [habits]);

	async function loadProfile() {
		const {
			data: { session },
		} = await supabase.auth.getSession();
		const user = session?.user;
		if (!user) return;

		const email = user.email ?? "No email";
		const name = user.user_metadata?.full_name ?? email.split("@")[0] ?? "Habit Builder";
		const joinedAt = user.created_at ? new Date(user.created_at).toLocaleDateString() : "Recently";

		setProfile({ name, email, joinedAt });
	}

	const handleRefresh = async () => {
		setRefreshing(true);
		await Promise.all([refetch(), refetchCategories(), refetchTags(), loadProfile()]);
		setRefreshing(false);
	};

	const handleCreateTag = async (name: string, color: string) => {
		await addTag(name, color);
	};

	const handleDeleteTag = (id: string, name: string) => {
		Alert.alert("Delete Tag", `Delete "${name}"? It will be removed from all habits.`, [
			{ text: "Cancel", style: "cancel" },
			{ text: "Delete", style: "destructive", onPress: () => deleteTag(id) },
		]);
	};

	const showAbout = () => {
		Alert.alert(
			"About Habit Tracker",
			"Track daily progress, organize habits by category, and review your weekly insights.",
		);
	};

	const showDataSummary = () => {
		Alert.alert(
			"Your Data",
			`${habits.length} habits, ${categories.length} categories, ${tags.length} tags, ${habitStats.reminders} habits with reminders.`,
		);
	};

	const handleLogout = async () => {
		Alert.alert("Log Out", "Are you sure you want to log out?", [
			{ text: "Cancel", style: "cancel" },
			{
				text: "Log Out",
				style: "destructive",
				onPress: async () => {
					await supabase.auth.signOut();
					router.replace("/(auth)/login");
				},
			},
		]);
	};

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 120 }}
			>
				<View className="flex-row items-center justify-between mb-8">
					<Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800">
						Settings
					</Text>
					<TouchableOpacity
						onPress={handleRefresh}
						disabled={refreshing}
						className="w-11 h-11 bg-white rounded-2xl items-center justify-center border border-slate-100"
					>
						{refreshing ? (
							<ActivityIndicator color="#0d9488" />
						) : (
							<RefreshCw size={19} color="#0d9488" />
						)}
					</TouchableOpacity>
				</View>

				<View className="bg-white border border-slate-100 rounded-[28px] p-5 mb-8">
					<View className="flex-row items-center">
						<View className="w-16 h-16 bg-teal-50 rounded-3xl items-center justify-center mr-4">
							<UserRound size={30} color="#0d9488" />
						</View>
						<View className="flex-1">
							<Text
								style={{ fontFamily: "PoppinsBold" }}
								className="text-xl text-slate-800"
								numberOfLines={1}
							>
								{profile.name}
							</Text>
							<Text
								style={{ fontFamily: "PoppinsRegular" }}
								className="text-sm text-slate-400"
								numberOfLines={1}
							>
								{profile.email}
							</Text>
						</View>
					</View>

					<View className="bg-slate-50 rounded-2xl p-4 mt-5">
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400 mb-1">
							Member since
						</Text>
						<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700">
							{profile.joinedAt}
						</Text>
					</View>
				</View>

				<View className="flex-row flex-wrap justify-between mb-3">
					<StatCard
						label="Total Habits"
						value={habitsLoading ? "..." : habits.length}
						accentClassName="bg-teal-50"
						icon={<Target size={20} color="#0d9488" />}
					/>
					<StatCard
						label="Categories"
						value={categoriesLoading ? "..." : categories.length}
						accentClassName="bg-violet-50"
						icon={<FolderArchive size={20} color="#7c3aed" />}
					/>
					<StatCard
						label="Tags"
						value={tagsLoading ? "..." : tags.length}
						accentClassName="bg-rose-50"
						icon={<Tag size={20} color="#e11d48" />}
					/>
					<StatCard
						label="Reminders"
						value={habitStats.reminders}
						accentClassName="bg-amber-50"
						icon={<Bell size={20} color="#d97706" />}
					/>
					<StatCard
						label="Custom Plans"
						value={habitStats.customPlans}
						accentClassName="bg-blue-50"
						icon={<CalendarClock size={20} color="#2563eb" />}
					/>
				</View>

				<SettingsSection title="Tags">
					<View className="p-4">
						<View className="flex-row items-center justify-between mb-4">
							<View>
								<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-base text-slate-800">
									Habit Tags
								</Text>
								<Text style={{ fontFamily: "PoppinsRegular" }} className="text-xs text-slate-400">
									Used in habit cards via habit_tags
								</Text>
							</View>
							<TouchableOpacity
								onPress={() => setTagModalVisible(true)}
								className="bg-teal-600 px-4 py-2 rounded-2xl"
							>
								<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-xs">
									Add
								</Text>
							</TouchableOpacity>
						</View>

						{tags.length === 0 ? (
							<View className="bg-slate-50 rounded-2xl p-4">
								<Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-sm">
									No tags yet. Create one and assign it from a habit card menu.
								</Text>
							</View>
						) : (
							<View className="flex-row flex-wrap gap-2">
								{tags.map((tag) => {
									const usageCount = habitTags.filter((item) => item.tag_id === tag.id).length;

									return (
										<TouchableOpacity
											key={tag.id}
											onLongPress={() => handleDeleteTag(tag.id, tag.name)}
											activeOpacity={0.7}
											style={{ backgroundColor: `${tag.color}18` }}
											className="flex-row items-center px-3 py-2 rounded-full"
										>
											<View
												style={{ backgroundColor: tag.color }}
												className="w-2.5 h-2.5 rounded-full mr-2"
											/>
											<Text
												style={{ fontFamily: "PoppinsSemiBold", color: tag.color }}
												className="text-xs"
											>
												#{tag.name}
											</Text>
											<Text
												style={{ fontFamily: "PoppinsRegular", color: tag.color }}
												className="text-[10px] ml-1"
											>
												{usageCount}
											</Text>
											<TouchableOpacity
												onPress={() => handleDeleteTag(tag.id, tag.name)}
												hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
												className="ml-2"
											>
												<Trash2 size={12} color={tag.color} />
											</TouchableOpacity>
										</TouchableOpacity>
									);
								})}
							</View>
						)}
					</View>
				</SettingsSection>

				<SettingsSection title="Preferences">
					<SettingsRow
						icon={<Bell size={19} color="#0d9488" />}
						title="Daily Summary"
						subtitle="Show a quick progress digest in Settings"
						right={
							<Switch
								value={settings.dailySummary}
								onValueChange={(value) => setSetting("dailySummary", value)}
								trackColor={{ false: "#e2e8f0", true: "#99f6e4" }}
								thumbColor={settings.dailySummary ? "#0d9488" : "#f8fafc"}
							/>
						}
					/>
					<Divider />
					<SettingsRow
						icon={<Sparkles size={19} color="#0d9488" />}
						title="Motivation Nudges"
						subtitle="Keep encouraging copy visible across the app"
						right={
							<Switch
								value={settings.motivationNudges}
								onValueChange={(value) => setSetting("motivationNudges", value)}
								trackColor={{ false: "#e2e8f0", true: "#99f6e4" }}
								thumbColor={settings.motivationNudges ? "#0d9488" : "#f8fafc"}
							/>
						}
					/>
					<Divider />
					<SettingsRow
						icon={<LayoutGrid size={19} color="#0d9488" />}
						title="Compact Cards"
						subtitle="A cleaner layout option for dense habit lists"
						right={
							<Switch
								value={settings.compactCards}
								onValueChange={(value) => setSetting("compactCards", value)}
								trackColor={{ false: "#e2e8f0", true: "#99f6e4" }}
								thumbColor={settings.compactCards ? "#0d9488" : "#f8fafc"}
							/>
						}
					/>
				</SettingsSection>

				{settings.dailySummary ? (
					<View className="bg-teal-600 rounded-[28px] p-5 mb-7">
						<Text style={{ fontFamily: "PoppinsBold" }} className="text-white text-lg mb-2">
							Today's Setup
						</Text>
						<Text style={{ fontFamily: "PoppinsRegular" }} className="text-teal-50 text-sm leading-5">
							You have {habits.length} habits ready, {habitStats.reminders} reminder-enabled habits,
							and {habitStats.uncategorized} habits waiting for a category.
						</Text>
					</View>
				) : null}

				<SettingsSection title="Shortcuts">
					<SettingsRow
						icon={<Target size={19} color="#0d9488" />}
						title="Add a Habit"
						subtitle="Create a new habit with frequency and reminders"
						onPress={() => router.push("/add")}
					/>
					<Divider />
					<SettingsRow
						icon={<FolderArchive size={19} color="#0d9488" />}
						title="Manage Categories"
						subtitle="Create, edit, and review habit groups"
						onPress={() => router.push("/categories")}
					/>
					<Divider />
					<SettingsRow
						icon={<Sparkles size={19} color="#0d9488" />}
						title="View Insights"
						subtitle="Open your weekly progress analytics"
						onPress={() => router.push("/insights")}
					/>
				</SettingsSection>

				<SettingsSection title="App & Data">
					<SettingsRow
						icon={<Database size={19} color="#0d9488" />}
						title="Data Summary"
						subtitle="See what is stored in your tracker"
						onPress={showDataSummary}
					/>
					<Divider />
					<SettingsRow
						icon={<ShieldCheck size={19} color="#0d9488" />}
						title="Account Security"
						subtitle="Your session is stored securely on this device"
					/>
					<Divider />
					<SettingsRow
						icon={<Info size={19} color="#0d9488" />}
						title="About"
						subtitle="Habit Tracker 1.0.0"
						onPress={showAbout}
					/>
				</SettingsSection>

				<TouchableOpacity
					onPress={handleLogout}
					className="flex-row items-center justify-center bg-white border border-red-100 rounded-3xl p-4"
				>
					<LogOut size={20} color="#ef4444" />
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-red-500 text-base ml-3">
						Log Out
					</Text>
				</TouchableOpacity>
			</ScrollView>

			<TagFormModal
				visible={tagModalVisible}
				onClose={() => setTagModalVisible(false)}
				onSave={handleCreateTag}
			/>
		</SafeAreaView>
	);
}
