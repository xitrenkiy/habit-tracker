import React, { useState, useEffect, useCallback } from "react";
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	Modal,
	Pressable,
	TextInput,
	ActivityIndicator,
	Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import {
	Plus,
	Pencil,
	Trash2,
	FolderArchive,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCategories, Category } from "@/hooks/useCategories";
import { useHabits } from "@/hooks/useHabits";
import CategoryIcon, { CATEGORY_ICONS } from "@/components/categories/CategoryIcon";

function CategoryFormModal({
	visible,
	onClose,
	onSave,
	initial,
}: {
	visible: boolean;
	onClose: () => void;
	onSave: (name: string, icon: string) => Promise<void>;
	initial?: Category | null;
}) {
	const insets = useSafeAreaInsets();
	const [name, setName] = useState("");
	const [icon, setIcon] = useState("book");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (visible) {
			setName(initial?.name ?? "");
			setIcon(initial?.icon ?? "book");
			setError("");
		}
	}, [visible, initial]);

	const handleSave = async () => {
		if (!name.trim()) {
			setError("Name is required");
			return;
		}
		setSubmitting(true);
		await onSave(name.trim(), icon);
		setSubmitting(false);
		onClose();
	};

	return (
		<Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
			<Pressable
				style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
				onPress={onClose}
			>
				<Pressable onPress={(e) => e.stopPropagation()}>
					<View
						style={{
							backgroundColor: "#f8fafc",
							borderTopLeftRadius: 28,
							borderTopRightRadius: 28,
							padding: 24,
							paddingBottom: insets.bottom + 24,
						}}
					>
						<Text
							style={{
								fontFamily: "PoppinsBold",
								fontSize: 20,
								color: "#1e293b",
								marginBottom: 20,
							}}
						>
							{initial ? "Edit Category" : "New Category"}
						</Text>

						<Text
							style={{
								fontFamily: "PoppinsSemiBold",
								fontSize: 12,
								color: "#64748b",
								marginBottom: 8,
								textTransform: "uppercase",
								letterSpacing: 1,
							}}
						>
							Name
						</Text>
						<TextInput
							value={name}
							onChangeText={(t) => {
								setName(t);
								setError("");
							}}
							placeholder="e.g. Health, Work, Learning"
							placeholderTextColor="#94a3b8"
							style={{
								fontFamily: "PoppinsRegular",
								fontSize: 15,
								color: "#1e293b",
								backgroundColor: "#fff",
								borderRadius: 14,
								padding: 14,
								borderWidth: error ? 1.5 : 1,
								borderColor: error ? "#f87171" : "#e2e8f0",
								marginBottom: 4,
							}}
						/>
						{error ? (
							<Text
								style={{
									fontFamily: "PoppinsRegular",
									fontSize: 12,
									color: "#f87171",
									marginBottom: 12,
									marginLeft: 4,
								}}
							>
								{error}
							</Text>
						) : (
							<View style={{ marginBottom: 16 }} />
						)}

						<Text
							style={{
								fontFamily: "PoppinsSemiBold",
								fontSize: 12,
								color: "#64748b",
								marginBottom: 10,
								textTransform: "uppercase",
								letterSpacing: 1,
							}}
						>
							Icon
						</Text>
						<View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
							{CATEGORY_ICONS.map((ic) => (
								<TouchableOpacity
									key={ic}
									onPress={() => setIcon(ic)}
									style={{
										width: 44,
										height: 44,
										borderRadius: 14,
										backgroundColor: icon === ic ? "#0d9488" : "#f1f5f9",
										alignItems: "center",
										justifyContent: "center",
									}}
								>
									<CategoryIcon name={ic} size={22} color={icon === ic ? "#fff" : "#64748b"} />
								</TouchableOpacity>
							))}
						</View>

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
									{initial ? "Save Changes" : "Create Category"}
								</Text>
							)}
						</TouchableOpacity>
					</View>
				</Pressable>
			</Pressable>
		</Modal>
	);
}

export default function Categories() {
	const router = useRouter();
	const { categories, loading, refetch, addCategory, updateCategory, deleteCategory } =
		useCategories();
	const { habits } = useHabits();
	const [formVisible, setFormVisible] = useState(false);
	const [editing, setEditing] = useState<Category | null>(null);

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, []),
	);

	const handleDelete = (category: Category) => {
		Alert.alert(
			"Delete Category",
			`Delete "${category.name}"? Habits in this category won't be deleted.`,
			[
				{ text: "Cancel", style: "cancel" },
				{ text: "Delete", style: "destructive", onPress: () => deleteCategory(category.id) },
			],
		);
	};

	const handleSave = async (name: string, icon: string) => {
		if (editing) {
			await updateCategory(editing.id, name, icon);
		} else {
			await addCategory(name, icon);
		}
	};

	if (loading) {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "#f8fafc",
				}}
			>
				<ActivityIndicator size="large" color="#0d9488" />
			</View>
		);
	}

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: "#f8fafc" }}>
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
			>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: 32,
					}}
				>
					<Text style={{ fontFamily: "PoppinsBold", fontSize: 30, color: "#1e293b" }}>
						Categories
					</Text>
					<TouchableOpacity
						onPress={() => {
							setEditing(null);
							setFormVisible(true);
						}}
						style={{
							width: 40,
							height: 40,
							borderRadius: 14,
							backgroundColor: "#0d9488",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<Plus size={20} color="#fff" />
					</TouchableOpacity>
				</View>

				{categories.length === 0 ? (
					<View style={{ alignItems: "center", marginTop: 60 }}>
						<View
							style={{
								width: 80,
								height: 80,
								borderRadius: 24,
								backgroundColor: "#f1f5f9",
								alignItems: "center",
								justifyContent: "center",
								marginBottom: 16,
							}}
						>
							<FolderArchive size={40} color="#94a3b8" />
						</View>
						<Text
							style={{
								fontFamily: "PoppinsSemiBold",
								fontSize: 18,
								color: "#1e293b",
								marginBottom: 8,
							}}
						>
							No categories yet
						</Text>
						<Text
							style={{
								fontFamily: "PoppinsRegular",
								fontSize: 14,
								color: "#94a3b8",
								textAlign: "center",
							}}
						>
							Create categories to organize your habits
						</Text>
					</View>
				) : (
					<View style={{ gap: 12 }}>
						{categories.map((category) => {
							const habitCount = habits.filter((h) => h.category_id === category.id).length;
							return (
								<TouchableOpacity
									key={category.id}
									onPress={() =>
										router.push({ pathname: "/categories/[id]", params: { id: category.id } })
									}
									activeOpacity={0.75}
									style={{
										backgroundColor: "#fff",
										borderRadius: 20,
										padding: 16,
										flexDirection: "row",
										alignItems: "center",
										gap: 14,
										borderWidth: 1,
										borderColor: "#f1f5f9",
									}}
								>
									<View
										style={{
											width: 48,
											height: 48,
											borderRadius: 16,
											backgroundColor: "#f0fdfa",
											alignItems: "center",
											justifyContent: "center",
										}}
									>
										<CategoryIcon name={category.icon} size={24} color="#0d9488" />
									</View>

									<View style={{ flex: 1 }}>
										<Text style={{ fontFamily: "PoppinsSemiBold", fontSize: 15, color: "#1e293b" }}>
											{category.name}
										</Text>
										<Text style={{ fontFamily: "PoppinsRegular", fontSize: 12, color: "#94a3b8" }}>
											{habitCount} {habitCount === 1 ? "habit" : "habits"}
										</Text>
									</View>

									<TouchableOpacity
										onPress={(event) => {
											event.stopPropagation();
											setEditing(category);
											setFormVisible(true);
										}}
										hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
										style={{ marginRight: 4 }}
									>
										<Pencil size={17} color="#94a3b8" />
									</TouchableOpacity>
									<TouchableOpacity
										onPress={(event) => {
											event.stopPropagation();
											handleDelete(category);
										}}
										hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
									>
										<Trash2 size={17} color="#f87171" />
									</TouchableOpacity>
								</TouchableOpacity>
							);
						})}
					</View>
				)}
			</ScrollView>

			<CategoryFormModal
				visible={formVisible}
				onClose={() => {
					setFormVisible(false);
					setEditing(null);
				}}
				onSave={handleSave}
				initial={editing}
			/>
		</SafeAreaView>
	);
}
